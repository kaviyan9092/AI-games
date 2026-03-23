import React from "react";
import { FaMicrophone, FaVolumeUp, FaRobot } from "react-icons/fa";

const scenes = [
  {
    id: "start",
    title: "START GAME",
    description: "A dark fantasy forest with a glowing 'Start Game' button.",
    image: "/images/start-forest.jpg",
    extra: <button className="glow-btn">Start Game</button>,
    ai: true,
  },
  {
    id: "story",
    title: "STORY SCENE",
    description:
      'A shadow monster with glowing eyes appears. "You enter a dark forest. A mysterious creature emerges..."',
    image: "/images/shadow-monster.jpg",
    ai: true,
  },
  {
    id: "choice",
    title: "CHOICE SCREEN",
    description: "Game UI with buttons:",
    image: "/images/choice-ui.jpg",
    extra: (
      <div className="choices">
        <button>Fight</button>
        <button>Run Away</button>
      </div>
    ),
  },
  {
    id: "battle",
    title: "BATTLE SCENE",
    description: "A warrior fighting a monster in a cave with cinematic lighting.",
    image: "/images/battle-cave.jpg",
  },
  {
    id: "dialogue",
    title: "CHARACTER DIALOGUE",
    description: (
      <>
        <div className="dialogue">
          <div className="hero">
            <span className="bubble">Hero: "I will defeat you!"</span>
            <FaMicrophone className="icon" />
            <FaVolumeUp className="icon" />
          </div>
          <div className="villain">
            <span className="bubble">Villain: "You cannot escape your fate!"</span>
            <FaMicrophone className="icon" />
            <FaVolumeUp className="icon" />
          </div>
        </div>
        <div className="voice-indicators">
          <span>Voice narration</span> <FaMicrophone className="icon" />
        </div>
      </>
    ),
    image: "/images/dialogue.jpg",
    ai: true,
    voice: true,
  },
  {
    id: "result-victory",
    title: "RESULT SCENE",
    description: "Victory after battle. Escape to a peaceful village.",
    image: "/images/victory.jpg",
  },
  {
    id: "result-escape",
    title: "RESULT SCENE",
    description: "Escape to a peaceful village.",
    image: "/images/escape.jpg",
  },
  {
    id: "end",
    title: "ENDING SCREEN",
    description: "A glowing 'THE END' screen with fantasy elements like fire, trophy, and magical effects.",
    image: "/images/the-end.jpg",
    extra: <span className="trophy">🏆</span>,
  },
];

const arrows = [
  ["start", "story"],
  ["story", "choice"],
  ["choice", "battle"],
  ["battle", "dialogue"],
  ["dialogue", "result-victory"],
  ["dialogue", "result-escape"],
  ["result-victory", "end"],
  ["result-escape", "end"],
  ["choice", "result-escape"], // Run Away
];

const ScenePanel = ({ scene }) => (
  <div className="scene-panel">
    <div className="scene-image" style={{ backgroundImage: `url(${scene.image})` }} />
    <div className="scene-content">
      <h3>{scene.title}</h3>
      <div className="scene-desc">{scene.description}</div>
      {scene.extra}
      <div className="scene-icons">
        {scene.ai && <FaRobot title="AI generated story" className="ai-icon" />}
        {scene.voice && <FaMicrophone title="Voice narration" className="voice-icon" />}
      </div>
    </div>
  </div>
);

const Arrow = ({ from, to }) => (
  <div className={`arrow arrow-${from}-to-${to}`}>→</div>
);

export default function GameStoryboard() {
  return (
    <div className="storyboard-container dark-fantasy">
      <div className="panels">
        {scenes.map((scene) => (
          <ScenePanel key={scene.id} scene={scene} />
        ))}
      </div>
      <div className="arrows">
        {arrows.map(([from, to], i) => (
          <Arrow key={i} from={from} to={to} />
        ))}
      </div>
    </div>
  );
}

// Add dark fantasy, cinematic, and UI styles in your CSS for .dark-fantasy, .scene-panel, .arrow, .ai-icon, .voice-icon, etc.