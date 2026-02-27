import React from 'react';

const AboutPage = () => {
  return (
    <div className="container px-4 py-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="dsa-heading mb-8 text-center">About Me</h1>
        
        <div className="prose prose-lg dark:prose-invert max-w-none">
          <p className="lead text-xl mb-8">
            👋 Hey there! I'm <strong>Vikas S, Son of Sathyanarayana</strong> — a passionate and curious 
            <strong> Computer Science Engineering student</strong> at <strong>Government Engineering College, Hassan (VTU)</strong>. 
            I’m on an exciting journey to become a skilled developer and tech innovator.
          </p>
          
          <h2 className="text-2xl font-bold mb-4">💻 My Journey</h2>
          <p>
            I’ve built a solid foundation in programming, data structures, and databases, and I love working on 
            projects that blend creativity with technology. From developing <strong>Flask-based web apps</strong> to 
            experimenting with <strong>AI, ML, and cybersecurity systems</strong> like IDS-IPS, I’m always eager to 
            explore how tech can make an impact.
          </p>
          
          <h2 className="text-2xl font-bold mb-4 mt-8">🚀 What I Do</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>Develop full-stack web apps using <strong>Flask, HTML, CSS, JS</strong>, and databases like <strong>MySQL</strong>.</li>
            <li>Work on intelligent systems integrating <strong>AI and automation</strong>.</li>
            <li>Build and enhance security tools like <strong>Intrusion Detection and Prevention Systems (IDS/IPS)</strong>.</li>
            <li>Take part in <strong>hackathons</strong> and collaborative projects like <em>JanSamvaad</em> and <em>Agro Product Selling Platform</em>.</li>
          </ul>
          
          <h2 className="text-2xl font-bold mb-4 mt-8">🔍 Looking Ahead</h2>
          <p>
            My goal is to work in cutting-edge domains like <strong>AI, cybersecurity, and full-stack development</strong>, 
            while contributing to open-source projects and learning from industry experts. I’m constantly upgrading my skills 
            to stay up-to-date with the latest in the tech world.
          </p>
          
          <h2 className="text-2xl font-bold mb-4 mt-8">🌟 Let's Connect!</h2>
          <p>
            If you’re into tech, AI, or development like me — let’s collaborate or share some cool project ideas! 
            I’m always excited to learn, build, and grow with fellow developers.
          </p>
          
          <div className="mt-6 flex flex-col space-y-2">
            <p><strong>📩 Email:</strong> <a href="mailto:vikaspapti033@gmail.com" className="text-dsa-purple hover:underline">vikaspapti033@gmail.com</a></p>
            <p><strong>🔗 LinkedIn:</strong> <a href="https://www.linkedin.com/in/vikas-s-p/" target="_blank" rel="noopener noreferrer" className="text-dsa-purple hover:underline">vikas-s-p</a></p>
            <p><strong>💾 GitHub:</strong> <a href="https://github.com/vikas1718" target="_blank" rel="noopener noreferrer" className="text-dsa-purple hover:underline">vikas1718</a></p>
          </div>
          
          <div className="bg-secondary/30 p-6 rounded-lg mt-10">
            <h3 className="text-xl font-semibold mb-4">About My Projects</h3>
            <p>
              I’ve worked on impactful projects like <strong>IDS-IPS</strong> for network security analysis, 
              <strong>JanSamvaad</strong> for citizen voice reporting, and a <strong>Smart Agro Product Selling Platform</strong> 
              for farmers. Each project reflects my interest in creating tech that actually helps people and solves real-world problems.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
