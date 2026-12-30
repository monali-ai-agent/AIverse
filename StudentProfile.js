import { useEffect, useState }
from "react";

import { getXP }
from "../utils/xpManager";

function StudentProfile() {

  const [xp, setXP] =
    useState(0);

  useEffect(() => {

    setXP(getXP());

  }, []);

  const level =
    Math.floor(xp / 100) + 1;

  const maxXP = level * 100;

  return (

    <div>

      <h2>
        Student Profile 👨‍🎓
      </h2>

      <h3>
        Level {level}
      </h3>

      <p>
        XP: {xp}
      </p>

      <div
        style={{
          width:"300px",
          height:"20px",
          background:"#ddd"
        }}
      >

        <div
          style={{
            width:
            `${(xp/maxXP)*100}%`,
            height:"100%",
            background:"green"
          }}
        />

      </div>
     <h3>Achievements</h3>

<ul>

  {xp >= 50 &&
    <li>
      🏅 First Quiz
    </li>
  }

  {xp >= 100 &&
    <li>
      🏅 AI Explorer
    </li>
  }

  {xp >= 200 &&
    <li>
      🏅 ML Learner
    </li>
  }

  {xp >= 500 &&
    <li>
      🏅 AI Master
    </li>
  }

</ul>
    </div>

  );
}

export default StudentProfile;