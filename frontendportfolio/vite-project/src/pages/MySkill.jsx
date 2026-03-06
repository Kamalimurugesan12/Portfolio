import React, { useEffect, useState } from 'react'
import { getskills } from '../service/MySkillService'
import "./MySkill.css"

function MySkill() {

  const [skills, setSkills] = useState([])

  useEffect(() => {
    getskills().then(res => setSkills(res.data))
  }, [])

  if (skills.length === 0) {
    return <h1 style={{ textAlign: "center" }}>Loading...</h1>
  }

  return (
    <div className="skill-container">

      <h1 className="skill-title">Skills</h1>

      <div className="skill-timeline">

        {skills.map((skill, index) => (
          <div key={index} className="skill-item">

            {/* Circle (You can later replace with icons) */}
            <div className="skill-circle">
              🌟
            </div>

            {/* Content Card */}
            <div className="skill-content">
              <h2 className="skill-heading">{skill.languages}</h2>

              <p className="skill-text">
                {skill.specification.join(", ")}
              </p>
            </div>

          </div>
        ))}

      </div>

    </div>
  )
}

export default MySkill