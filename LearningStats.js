import React from "react";

function LearningStats() {
  const stats = {
    progress: 75,
    xp: 550,
    quizzes: 12,
    certificates: 1
  };

  return (
    <div className="card">
      <h2>📈 Learning Statistics</h2>

      <p>Course Progress: {stats.progress}%</p>

      <progress
        value={stats.progress}
        max="100"
        style={{ width: "100%" }}
      />

      <p>🏆 XP Earned: {stats.xp}</p>

      <p>📝 Quizzes Completed: {stats.quizzes}</p>

      <p>🎓 Certificates Earned: {stats.certificates}</p>
    </div>
  );
}

export default LearningStats;