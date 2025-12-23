import { useState } from 'react';
import { skillCategories } from '../data/portfolioData';

function SkillItem({ skill }) {
  const pips = [];
  for (let i = 0; i < 5; i++) {
    pips.push(
      <div
        key={i}
        className={`pip ${i < skill.level ? 'filled' : ''} ${skill.max && i < skill.level ? 'max' : ''}`}
      />
    );
  }

  return (
    <div className="skill-item">
      <div className="skill-item-info">
        <span className="skill-item-icon">{skill.icon}</span>
        <span className="skill-item-name">{skill.name}</span>
      </div>
      <div className="skill-level-bar">
        <div className="level-pips">{pips}</div>
        <span className="skill-exp">{skill.max ? 'MAX' : `${skill.level}/5`}</span>
      </div>
    </div>
  );
}

function SkillCategory({ category }) {
  const [active, setActive] = useState(false);

  return (
    <div className={`skill-category ${active ? 'active' : ''}`} data-category={category.id}>
      <div
        className="skill-category-header"
        onClick={() => setActive(!active)}
      >
        <div className="category-info">
          <span className="category-icon">{category.icon}</span>
          <span className="category-title">{category.title}</span>
        </div>
        <div className="category-level">
          <div className="category-xp-bar">
            <div className="category-xp-fill" style={{ width: `${category.xp}%` }}></div>
          </div>
          <span className="level-text">LV.{category.level}</span>
          <span className="expand-icon">►</span>
        </div>
      </div>
      <div className="skill-items">
        {category.skills.map((skill, index) => (
          <SkillItem key={index} skill={skill} />
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  const totalSkills = skillCategories.reduce((sum, cat) => sum + cat.skills.length, 0);

  return (
    <section id="skills">
      <div className="pixel-box">
        <h2>SKILL TREE</h2>
        <div className="skill-tree">
          {skillCategories.map((category) => (
            <SkillCategory key={category.id} category={category} />
          ))}
        </div>

        <div className="skill-tree-footer">
          <span className="total-skills">{totalSkills}+ SKILLS UNLOCKED</span>
          <div className="skill-points">
            <span className="points-icon">⭐</span>
            <span>TOTAL XP: 12,500</span>
          </div>
        </div>
      </div>
    </section>
  );
}
