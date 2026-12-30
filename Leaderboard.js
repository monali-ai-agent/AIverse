function Leaderboard() {

  const students = [
    { name: "Monali", xp: 550 },
    { name: "Student A", xp: 420 },
    { name: "Student B", xp: 300 },
    { name: "Student C", xp: 250 }
  ];

  return (
    <div>

      <h2>🏆 Leaderboard</h2>

      <table border="1" cellPadding="10">

        <thead>
          <tr>
            <th>Rank</th>
            <th>Name</th>
            <th>XP</th>
          </tr>
        </thead>

        <tbody>

          {students.map(
            (student, index) => (

              <tr key={index}>

                <td>{index + 1}</td>

                <td>{student.name}</td>

                <td>{student.xp}</td>

              </tr>

            )
          )}

        </tbody>

      </table>

    </div>
  );
}

export default Leaderboard;