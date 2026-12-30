import { useState } from "react";
import "./CourseRoadmap.css";

function CourseRoadmap() {

const [activeModule, setActiveModule] = useState(null);

const modules = [
{
title: "AI Basics",
description: "Understand Artificial Intelligence, its history, applications and intelligent systems.",
icon: "🤖",
level: "Beginner",
duration: "2 Hours",
status: "completed",
progress: 100
},
{
title: "Machine Learning",
description: "Learn supervised, unsupervised learning and machine learning algorithms.",
icon: "📊",
level: "Beginner",
duration: "4 Hours",
status: "completed",
progress: 100
},
{
title: "Deep Learning",
description: "Explore neural networks, activation functions and deep learning architectures.",
icon: "🧠",
level: "Intermediate",
duration: "5 Hours",
status: "unlocked",
progress: 0
},
{
title: "Computer Vision",
description: "Discover how AI understands images, videos and visual information.",
icon: "👁️",
level: "Intermediate",
duration: "4 Hours",
status: "locked",
progress: 0
},
{
title: "Natural Language Processing",
description: "Understand how AI processes human language, text and conversations.",
icon: "💬",
level: "Advanced",
duration: "5 Hours",
status: "locked",
progress: 0
},
{
title: "Generative AI",
description: "Explore large language models, prompt engineering and AI content generation.",
icon: "✨",
level: "Advanced",
duration: "4 Hours",
status: "locked",
progress: 0
}
];

const completed = modules.filter(
module => module.status === "completed"
).length;

const overallProgress = Math.round(
(completed / modules.length) * 100
);

const handleModuleClick = (module) => {
if (module.status === "locked") return;

setActiveModule(
  activeModule === module.title ? null : module.title
);

};

return (
<div className="roadmap-container">

  {/* Header */}
  <div className="roadmap-header">

    <div>
      <span className="roadmap-label">
        YOUR LEARNING JOURNEY
      </span>

      <h2>Learning Roadmap 🗺️</h2>

      <p>
        Follow your personalized path to becoming an AI expert.
      </p>
    </div>

    <div className="roadmap-progress-circle">
      <strong>{overallProgress}%</strong>
      <span>Completed</span>
    </div>

  </div>

  {/* Overall Progress */}
  <div className="roadmap-progress-info">

    <div className="roadmap-progress-text">
      <span>Course Completion</span>
      <strong>
        {completed}/{modules.length} Modules
      </strong>
    </div>

    <div className="roadmap-progress-track">
      <div
        className="roadmap-progress-fill"
        style={{ width: `${overallProgress}%` }}
      />
    </div>

  </div>

  {/* Learning Path */}
  <div className="roadmap-list">

    {modules.map((module, index) => {

      const isCompleted = module.status === "completed";
      const isLocked = module.status === "locked";
      const isActive = module.status === "unlocked";

      return (

        <div
          className={`roadmap-item ${
            isCompleted ? "completed" :
            isActive ? "active" : "locked"
          }`}
          key={module.title}
        >

          {/* Timeline */}
          <div className="roadmap-timeline">

            <div className="roadmap-node">
              {isCompleted
                ? "✓"
                : isLocked
                ? "🔒"
                : index + 1}
            </div>

            {index !== modules.length - 1 && (
              <div className="roadmap-line" />
            )}

          </div>

          {/* Module Card */}
          <div className="roadmap-card">

            <div className="roadmap-card-top">

              <div className="roadmap-module-icon">
                {module.icon}
              </div>

              <div className="roadmap-module-info">

                <span className="roadmap-level">
                  {module.level}
                </span>

                <h3>{module.title}</h3>

                <p>{module.description}</p>

              </div>

              <div className="roadmap-status">

                {isCompleted && (
                  <span className="status-completed">
                    Completed ✓
                  </span>
                )}

                {isActive && (
                  <span className="status-active">
                    Available
                  </span>
                )}

                {isLocked && (
                  <span className="status-locked">
                    Locked 🔒
                  </span>
                )}

              </div>

            </div>

            <div className="roadmap-card-bottom">

              <span>⏱️ {module.duration}</span>

              <button
                className={
                  isLocked
                    ? "roadmap-disabled-btn"
                    : "roadmap-action-btn"
                }
                disabled={isLocked}
                onClick={() => handleModuleClick(module)}
              >
                {isCompleted
                  ? "Review Module →"
                  : isActive
                  ? "Start Learning →"
                  : "Locked"}
              </button>

            </div>

            {activeModule === module.title && (
              <div className="roadmap-details">
                <strong>{module.title}</strong>
                <p>
                  This module is available in your learning roadmap.
                  Connect this button to your course page to begin
                  lessons, activities and quizzes.
                </p>
              </div>
            )}

          </div>

        </div>

      );

    })}

  </div>

  {/* Bottom Message */}
  <div className="roadmap-footer">

    <span>🚀</span>

    <div>
      <h3>Keep Moving Forward!</h3>
      <p>
        Complete each module to unlock the next stage of your AI journey.
      </p>
    </div>

  </div>

</div>

);
}

export default CourseRoadmap;