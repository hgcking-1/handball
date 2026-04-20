const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const path = require('path');

const app = express();
const db = new sqlite3.Database('./handball.db');

app.use(cors());
app.use(express.json());

// 데이터베이스 초기화
db.serialize(() => {
  // 학생 평가 테이블 (개인)
  db.run(`CREATE TABLE IF NOT EXISTS evaluations (
    student_id TEXT PRIMARY KEY,
    name TEXT,
    class_name TEXT,
    shoot INTEGER DEFAULT 0,
    dribble INTEGER DEFAULT 0,
    pass INTEGER DEFAULT 0,
    combined INTEGER DEFAULT 0
  )`);

  // 팀 경기 결과 테이블
  db.run(`CREATE TABLE IF NOT EXISTS team_results (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    class_name TEXT,
    team_name TEXT,
    opponent_team TEXT,
    score TEXT,
    result TEXT,
    date TEXT
  )`);
});

// 학생 로그인 및 정보 가져오기 (가입 없이 학번/이름으로 접속)
app.post('/api/login', (req, res) => {
  const { studentId, name } = req.body;
  db.get('SELECT * FROM evaluations WHERE student_id = ?', [studentId], (err, row) => {
    if (err) return res.status(500).json({ error: err.message });
    if (row) {
      res.json(row);
    } else {
      // 정보가 없으면 기본 데이터 생성 (최초 접속)
      const className = studentId.substring(0, 1) + '반'; // 예: 30101 -> 3반 (학번에 따른 자동 분류 로직은 수정 가능)
      db.run('INSERT INTO evaluations (student_id, name, class_name) VALUES (?, ?, ?)', [studentId, name, className], function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ student_id: studentId, name, class_name: className, shoot: 0, dribble: 0, pass: 0, combined: 0 });
      });
    }
  });
});

// 개인 평가 업데이트
app.post('/api/evaluate', (req, res) => {
  const { studentId, shoot, dribble, pass, combined } = req.body;
  db.run(`UPDATE evaluations SET shoot = ?, dribble = ?, pass = ?, combined = ? WHERE student_id = ?`, 
    [shoot, dribble, pass, combined, studentId], (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ success: true });
    });
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
