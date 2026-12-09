#!/usr/bin/env node
// App Todo dòng lệnh theo HOP_DONG.md. Chỉ dùng mô-đun có sẵn của Node.
'use strict';

const fs = require('node:fs');
const path = require('node:path');

const DATA_FILE = path.join(__dirname, 'todos.json');
const USAGE = 'Cách dùng: node todo.js <add "<tên việc>" [--due YYYY-MM-DD] | list | done <số> | rename <số> "<tên mới>" | delete <số>>';

class UserError extends Error {}

// ---- Lưu trữ ----

function loadData() {
  if (!fs.existsSync(DATA_FILE)) {
    return { nextId: 1, todos: [] };
  }
  let data;
  try {
    data = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
  } catch (err) {
    throw new UserError(`Không đọc được ${DATA_FILE}: ${err.message}`);
  }
  if (!data || !Array.isArray(data.todos)) {
    throw new UserError(`Tệp ${DATA_FILE} không đúng định dạng.`);
  }
  // nextId giữ số lớn nhất từng cấp, để số không bị dùng lại.
  const maxId = data.todos.reduce((m, t) => Math.max(m, t.id), 0);
  if (!Number.isInteger(data.nextId) || data.nextId <= maxId) {
    data.nextId = maxId + 1;
  }
  return data;
}

function saveData(data) {
  const tmp = DATA_FILE + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(data, null, 2) + '\n', 'utf8');
  fs.renameSync(tmp, DATA_FILE);
}

// ---- Lệnh ----

// Kiểm hạn dạng YYYY-MM-DD và là ngày có thật trên lịch.
// Hạn được giữ nguyên dạng chuỗi, không đổi qua Date theo giờ máy,
// nên kết quả như nhau ở mọi múi giờ.
function parseDue(raw) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(raw);
  if (!m) {
    throw new UserError(`Hạn không hợp lệ: ${raw}. Dùng dạng YYYY-MM-DD, ví dụ 2026-12-10.`);
  }
  const year = Number(m[1]);
  const month = Number(m[2]);
  const day = Number(m[3]);
  const daysInMonth = new Date(Date.UTC(year, month, 0)).getUTCDate();
  if (month < 1 || month > 12 || day < 1 || day > daysInMonth) {
    throw new UserError(`Hạn không phải ngày có thật: ${raw}.`);
  }
  return raw;
}

// Tách --due <ngày> (hoặc --due=<ngày>) khỏi các tham số còn lại.
function splitDue(args) {
  const rest = [];
  let due;
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    let value;
    if (a === '--due') {
      value = args[i + 1];
      i += 1;
      if (value === undefined || value.trim() === '') {
        throw new UserError('Thiếu ngày sau --due. Dùng dạng YYYY-MM-DD.');
      }
    } else if (a.startsWith('--due=')) {
      value = a.slice('--due='.length);
      if (value.trim() === '') {
        throw new UserError('Thiếu ngày sau --due. Dùng dạng YYYY-MM-DD.');
      }
    } else {
      rest.push(a);
      continue;
    }
    if (due !== undefined) {
      throw new UserError('Chỉ được đặt một hạn cho mỗi việc.');
    }
    due = parseDue(value.trim());
  }
  return { rest, due };
}

function cmdAdd(args) {
  const { rest, due } = splitDue(args);
  if (rest.length === 0) {
    throw new UserError('Thiếu tên việc. ' + USAGE);
  }
  const name = rest.join(' ').trim();
  if (name === '') {
    throw new UserError('Tên việc không được rỗng.');
  }
  const data = loadData();
  const todo = { id: data.nextId, name, done: false };
  if (due !== undefined) {
    todo.due = due;
  }
  data.todos.push(todo);
  data.nextId += 1;
  saveData(data);
  console.log(`Đã thêm #${todo.id}: ${todo.name}`);
}

function cmdList() {
  const data = loadData();
  if (data.todos.length === 0) {
    console.log('Chưa có việc nào.');
    return;
  }
  const sorted = [...data.todos].sort((a, b) => a.id - b.id);
  for (const t of sorted) {
    const dueText = t.due ? ` (hạn ${t.due})` : '';
    console.log(`#${t.id} ${t.done ? '[x]' : '[ ]'} ${t.name}${dueText}`);
  }
}

function parseId(raw) {
  if (raw === undefined) {
    throw new UserError('Thiếu số của việc. ' + USAGE);
  }
  const s = String(raw).trim().replace(/^#/, '');
  if (!/^\d+$/.test(s) || Number(s) < 1) {
    throw new UserError(`Số của việc không hợp lệ: ${raw}`);
  }
  return Number(s);
}

function cmdDone(args) {
  const id = parseId(args[0]);
  const data = loadData();
  const todo = data.todos.find((t) => t.id === id);
  if (!todo) {
    throw new UserError(`Không có việc #${id}.`);
  }
  todo.done = true;
  saveData(data);
  console.log(`Đã xong #${todo.id}: ${todo.name}`);
}

function cmdRename(args) {
  const id = parseId(args[0]);
  if (args.length < 2) {
    throw new UserError('Thiếu tên mới. ' + USAGE);
  }
  const name = args.slice(1).join(' ').trim();
  if (name === '') {
    throw new UserError('Tên việc không được rỗng.');
  }
  const data = loadData();
  const todo = data.todos.find((t) => t.id === id);
  if (!todo) {
    throw new UserError(`Không có việc #${id}.`);
  }
  todo.name = name;
  saveData(data);
  console.log(`Đã đổi tên #${todo.id}: ${todo.name}`);
}

// Xóa một việc. nextId không lùi lại, nên số đã xóa không cấp lại cho việc mới.
function cmdDelete(args) {
  const id = parseId(args[0]);
  const data = loadData();
  const index = data.todos.findIndex((t) => t.id === id);
  if (index === -1) {
    throw new UserError(`Không có việc #${id}.`);
  }
  const [todo] = data.todos.splice(index, 1);
  saveData(data);
  console.log(`Đã xóa #${todo.id}: ${todo.name}`);
}

// ---- Điểm vào ----

function main(argv) {
  const [command, ...args] = argv;
  switch (command) {
    case 'add':
      return cmdAdd(args);
    case 'list':
      return cmdList();
    case 'done':
      return cmdDone(args);
    case 'rename':
      return cmdRename(args);
    case 'delete':
      return cmdDelete(args);
    default:
      throw new UserError(command ? `Lệnh không hợp lệ: ${command}. ${USAGE}` : USAGE);
  }
}

try {
  main(process.argv.slice(2));
} catch (err) {
  if (err instanceof UserError) {
    console.error(err.message);
  } else {
    console.error(`Lỗi: ${err.message}`);
  }
  process.exitCode = 1;
}
