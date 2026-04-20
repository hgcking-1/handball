import React, { useState, useEffect } from 'react';
import './App.css';

interface Student {
  student_id: string;
  name: string;
  class_name: string;
  shoot: number;
  dribble: number;
  pass: number;
  combined: number;
}

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [student, setStudent] = useState<Student | null>(null);
  const [studentId, setStudentId] = useState('');
  const [name, setName] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const response = await fetch('http://localhost:5000/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ studentId, name }),
    });
    const data = await response.json();
    setStudent(data);
    setIsLoggedIn(true);
  };

  const handleEvaluation = async (field: keyof Student, value: number) => {
    if (!student) return;
    const updatedStudent = { ...student, [field]: value };
    setStudent(updatedStudent);

    await fetch('http://localhost:5000/api/evaluate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        studentId: student.student_id,
        shoot: updatedStudent.shoot,
        dribble: updatedStudent.dribble,
        pass: updatedStudent.pass,
        combined: updatedStudent.combined,
      }),
    });
  };

  if (!isLoggedIn) {
    return (
      <div className="login-container">
        <h1>핸드볼 수업 홈페이지</h1>
        <p>서울대학교사범대학부설여자중학교 3학년</p>
        <form onSubmit={handleLogin}>
          <input 
            type="text" 
            placeholder="학번 (예: 30101)" 
            value={studentId} 
            onChange={(e) => setStudentId(e.target.value)} 
            required 
          />
          <input 
            type="text" 
            placeholder="이름" 
            value={name} 
            onChange={(e) => setName(e.target.value)} 
            required 
          />
          <button type="submit">입장하기</button>
        </form>
      </div>
    );
  }

  return (
    <div className="app-container">
      <header>
        <h2>{student?.class_name} {student?.name} 학생</h2>
        <button onClick={() => setIsLoggedIn(false)}>로그아웃</button>
      </header>

      <section className="eval-section">
        <h3>개인 실기 평가 (5단계)</h3>
        {['shoot', 'dribble', 'pass', 'combined'].map((field) => (
          <div key={field} className="eval-item">
            <label>{field === 'shoot' ? '슛' : field === 'dribble' ? '드리블' : field === 'pass' ? '패스' : '통합 동작'}</label>
            <div className="star-rating">
              {[1, 2, 3, 4, 5].map((num) => (
                <button 
                  key={num} 
                  className={student?.[field as keyof Student] >= num ? 'active' : ''}
                  onClick={() => handleEvaluation(field as keyof Student, num)}
                >
                  {num}
                </button>
              ))}
            </div>
          </div>
        ))}
      </section>

      <section className="team-section">
        <h3>우리 반 팀 경기 결과</h3>
        <div className="team-board">
          <p>아직 등록된 경기 결과가 없습니다.</p>
          {/* 향후 백엔드 데이터와 연결하여 팀별 순위표 및 경기 결과 출력 */}
        </div>
      </section>
    </div>
  );
}

export default App;
