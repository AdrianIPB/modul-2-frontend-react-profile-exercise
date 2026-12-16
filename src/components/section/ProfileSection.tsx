import React from "react";

export default function ProfileSection() {
  return (
    <section id="profile" className="profile-section">
      <div className="profile-container">
        {/* Header Layout */}
        <div className="profile-header">
          <h2 className="section-heading">PROFILE</h2>
          <p className="section-subtitle">About Me:</p>
        </div>

        {/*profile grid layout - gunakan grid | about me, grid photo*/}

        <section id="profile-grid" className="profile-grid-section">
          {/* Box 1 */}
          <div className="grid01">
            <h4>Background :</h4>
            <p>I live in a city filled with brim of joy and colors</p>
          </div>
          {/* Box 2 */}
          <div className="grid02">
            <h4>Career :</h4>
            <p>
              Computer Science is one of the majors I plan to persuade for
              future careers in web development and design.
            </p>
          </div>
          {/* Box 3 */}
          <div className="grid03">
            <h4>Hobby :</h4>
            <p>
              I play Minecraft because it's one of the games I enjoy the most
              throughout 2010s until today.
            </p>
          </div>
        </section>
      </div>
    </section>
  );
}
