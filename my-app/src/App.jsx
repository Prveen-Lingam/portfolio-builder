import React, { useState, useRef } from 'react';
import { Download, Eye, Edit3, User, Mail, Phone, MapPin, Calendar, Award, Briefcase, GraduationCap, Code, Palette, Camera, Music } from 'lucide-react';
import './App.css';

const App = () => {
  const [currentTemplate, setCurrentTemplate] = useState('modern');
  const [isEditing, setIsEditing] = useState(true);
  const [portfolioData, setPortfolioData] = useState({
    personalInfo: {
      name: 'ravi',
      email: 'ravi.g@email.com',
      phone: '+1 (555) 123-4567',
      location: 'New York, NY',
      title: 'Computer Science Student',
      bio: 'Passionate computer science student with a love for web development and artificial intelligence. Always eager to learn new technologies and solve complex problems.'
    },
    education: [
      {
        degree: 'Bachelor of Science in Computer Science',
        school: 'University of Technology',
        year: '2021 - 2025',
        gpa: '3.8/4.0'
      }
    ],
    experience: [
      {
        title: 'Frontend Developer Intern',
        company: 'Tech Startup Inc.',
        duration: 'Summer 2024',
        description: 'Developed responsive web applications using React.js and collaborated with design team to implement user interfaces.'
      }
    ],
    projects: [
      {
        name: 'E-commerce Website',
        tech: 'React, Node.js, MongoDB',
        description: 'Built a full-stack e-commerce platform with user authentication, payment integration, and admin dashboard.'
      },
      {
        name: 'Weather App',
        tech: 'JavaScript, API Integration',
        description: 'Created a responsive weather application with real-time data and 7-day forecasts.'
      }
    ],
    skills: ['JavaScript', 'React.js', 'Node.js', 'Python', 'SQL', 'Git', 'HTML/CSS', 'MongoDB']
  });

  const previewRef = useRef();

  const templates = {
    modern: {
      name: 'Modern',
      colors: { primary: '#6366f1', secondary: '#8b5cf6', accent: '#06b6d4' }
    },
    classic: {
      name: 'Classic',
      colors: { primary: '#1f2937', secondary: '#374151', accent: '#059669' }
    },
    creative: {
      name: 'Creative',
      colors: { primary: '#ec4899', secondary: '#f59e0b', accent: '#8b5cf6' }
    },
    minimal: {
      name: 'Minimal',
      colors: { primary: '#0f172a', secondary: '#64748b', accent: '#0ea5e9' }
    }
  };

  const handleInputChange = (section, field, value, index = null) => {
    setPortfolioData(prev => {
      const newData = { ...prev };
      if (index !== null) {
        newData[section][index][field] = value;
      } else if (section === 'personalInfo') {
        newData.personalInfo[field] = value;
      }
      return newData;
    });
  };

  const addSection = (section) => {
    const templates = {
      education: { degree: '', school: '', year: '', gpa: '' },
      experience: { title: '', company: '', duration: '', description: '' },
      projects: { name: '', tech: '', description: '' }
    };
    
    setPortfolioData(prev => ({
      ...prev,
      [section]: [...prev[section], templates[section]]
    }));
  };

  const removeSection = (section, index) => {
    setPortfolioData(prev => ({
      ...prev,
      [section]: prev[section].filter((_, i) => i !== index)
    }));
  };

  const exportToPDF = () => {
    const element = previewRef.current;
    if (!element) return;

  
    const printWindow = window.open('', '_blank');
    const template = templates[currentTemplate];
    
    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>${portfolioData.personalInfo.name} - Portfolio</title>
        <style>
          * { margin: 0; padding: 0; box-sizing: border-box; }
          body { 
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            line-height: 1.6;
            color: #333;
            background: white;
          }
          .portfolio {
            max-width: 800px;
            margin: 0 auto;
            padding: 40px 20px;
            background: white;
          }
          .header {
            text-align: center;
            padding: 30px 0;
            background: linear-gradient(135deg, ${template.colors.primary}, ${template.colors.secondary});
            color: white;
            border-radius: 10px;
            margin-bottom: 30px;
          }
          .name { font-size: 2.5em; font-weight: bold; margin-bottom: 10px; }
          .title { font-size: 1.3em; opacity: 0.9; margin-bottom: 15px; }
          .contact { display: flex; justify-content: center; gap: 20px; flex-wrap: wrap; }
          .contact span { font-size: 0.9em; }
          .section { margin: 30px 0; }
          .section h2 { 
            color: ${template.colors.primary}; 
            border-bottom: 2px solid ${template.colors.accent}; 
            padding-bottom: 10px; 
            margin-bottom: 20px; 
            font-size: 1.5em;
          }
          .bio { font-size: 1.1em; text-align: center; margin: 20px 0; }
          .item { margin-bottom: 20px; padding: 15px; border-left: 4px solid ${template.colors.accent}; background: #f8f9fa; }
          .item h3 { color: ${template.colors.primary}; margin-bottom: 5px; }
          .item-meta { color: ${template.colors.secondary}; font-weight: 500; margin-bottom: 8px; }
          .skills { display: flex; flex-wrap: wrap; gap: 10px; }
          .skill { 
            background: ${template.colors.primary}; 
            color: white; 
            padding: 8px 15px; 
            border-radius: 20px; 
            font-size: 0.9em; 
          }
          @media print {
            body { print-color-adjust: exact; }
            .portfolio { margin: 0; padding: 20px; }
          }
        </style>
      </head>
      <body>
        ${element.innerHTML}
      </body>
      </html>
    `);
    
    printWindow.document.close();
    printWindow.focus();
    
    setTimeout(() => {
      printWindow.print();
      printWindow.close();
    }, 250);
  };

  const PortfolioPreview = () => {
    const template = templates[currentTemplate];
    
    return (
      <div 
        className="portfolio-preview"
        ref={previewRef}
        style={{
          '--primary-color': template.colors.primary,
          '--secondary-color': template.colors.secondary,
          '--accent-color': template.colors.accent
        }}
      >
        <div className="portfolio">
          <div className="header">
            <h1 className="name">{portfolioData.personalInfo.name}</h1>
            <p className="title">{portfolioData.personalInfo.title}</p>
            <div className="contact">
              <span><Mail size={16} /> {portfolioData.personalInfo.email}</span>
              <span><Phone size={16} /> {portfolioData.personalInfo.phone}</span>
              <span><MapPin size={16} /> {portfolioData.personalInfo.location}</span>
            </div>
          </div>

          <div className="section">
            <h2><User size={24} /> About Me</h2>
            <p className="bio">{portfolioData.personalInfo.bio}</p>
          </div>

          <div className="section">
            <h2><GraduationCap size={24} /> Education</h2>
            {portfolioData.education.map((edu, index) => (
              <div key={index} className="item">
                <h3>{edu.degree}</h3>
                <p className="item-meta">{edu.school} • {edu.year}</p>
                {edu.gpa && <p>GPA: {edu.gpa}</p>}
              </div>
            ))}
          </div>

          <div className="section">
            <h2><Briefcase size={24} /> Experience</h2>
            {portfolioData.experience.map((exp, index) => (
              <div key={index} className="item">
                <h3>{exp.title}</h3>
                <p className="item-meta">{exp.company} • {exp.duration}</p>
                <p>{exp.description}</p>
              </div>
            ))}
          </div>

          <div className="section">
            <h2><Code size={24} /> Projects</h2>
            {portfolioData.projects.map((project, index) => (
              <div key={index} className="item">
                <h3>{project.name}</h3>
                <p className="item-meta">Technologies: {project.tech}</p>
                <p>{project.description}</p>
              </div>
            ))}
          </div>

          <div className="section">
            <h2><Award size={24} /> Skills</h2>
            <div className="skills">
              {portfolioData.skills.map((skill, index) => (
                <span key={index} className="skill">{skill}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const EditingPanel = () => (
    <div className="editing-panel">
      <div className="panel-header">
        <h2>Portfolio Builder</h2>
        <div className="template-selector">
          <label>Template:</label>
          <select 
            value={currentTemplate} 
            onChange={(e) => setCurrentTemplate(e.target.value)}
          >
            {Object.entries(templates).map(([key, template]) => (
              <option key={key} value={key}>{template.name}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="form-section">
        <h3><User size={20} /> Personal Information</h3>
        <div className="form-group">
          <label>Name:</label>
          <input
            type="text"
            value={portfolioData.personalInfo.name}
            onChange={(e) => handleInputChange('personalInfo', 'name', e.target.value)}
          />
        </div>
        <div className="form-group">
          <label>Title:</label>
          <input
            type="text"
            value={portfolioData.personalInfo.title}
            onChange={(e) => handleInputChange('personalInfo', 'title', e.target.value)}
          />
        </div>
        <div className="form-group">
          <label>Email:</label>
          <input
            type="email"
            value={portfolioData.personalInfo.email}
            onChange={(e) => handleInputChange('personalInfo', 'email', e.target.value)}
          />
        </div>
        <div className="form-group">
          <label>Phone:</label>
          <input
            type="text"
            value={portfolioData.personalInfo.phone}
            onChange={(e) => handleInputChange('personalInfo', 'phone', e.target.value)}
          />
        </div>
        <div className="form-group">
          <label>Location:</label>
          <input
            type="text"
            value={portfolioData.personalInfo.location}
            onChange={(e) => handleInputChange('personalInfo', 'location', e.target.value)}
          />
        </div>
        <div className="form-group">
          <label>Bio:</label>
          <textarea
            value={portfolioData.personalInfo.bio}
            onChange={(e) => handleInputChange('personalInfo', 'bio', e.target.value)}
            rows="4"
          />
        </div>
      </div>

      <div className="form-section">
        <div className="section-header">
          <h3><GraduationCap size={20} /> Education</h3>
          <button onClick={() => addSection('education')} className="add-btn">+ Add</button>
        </div>
        {portfolioData.education.map((edu, index) => (
          <div key={index} className="dynamic-section">
            <div className="section-controls">
              <button onClick={() => removeSection('education', index)} className="remove-btn">×</button>
            </div>
            <div className="form-group">
              <label>Degree:</label>
              <input
                type="text"
                value={edu.degree}
                onChange={(e) => handleInputChange('education', 'degree', e.target.value, index)}
              />
            </div>
            <div className="form-group">
              <label>School:</label>
              <input
                type="text"
                value={edu.school}
                onChange={(e) => handleInputChange('education', 'school', e.target.value, index)}
              />
            </div>
            <div className="form-group">
              <label>Year:</label>
              <input
                type="text"
                value={edu.year}
                onChange={(e) => handleInputChange('education', 'year', e.target.value, index)}
              />
            </div>
            <div className="form-group">
              <label>GPA (optional):</label>
              <input
                type="text"
                value={edu.gpa}
                onChange={(e) => handleInputChange('education', 'gpa', e.target.value, index)}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="form-section">
        <div className="section-header">
          <h3><Briefcase size={20} /> Experience</h3>
          <button onClick={() => addSection('experience')} className="add-btn">+ Add</button>
        </div>
        {portfolioData.experience.map((exp, index) => (
          <div key={index} className="dynamic-section">
            <div className="section-controls">
              <button onClick={() => removeSection('experience', index)} className="remove-btn">×</button>
            </div>
            <div className="form-group">
              <label>Title:</label>
              <input
                type="text"
                value={exp.title}
                onChange={(e) => handleInputChange('experience', 'title', e.target.value, index)}
              />
            </div>
            <div className="form-group">
              <label>Company:</label>
              <input
                type="text"
                value={exp.company}
                onChange={(e) => handleInputChange('experience', 'company', e.target.value, index)}
              />
            </div>
            <div className="form-group">
              <label>Duration:</label>
              <input
                type="text"
                value={exp.duration}
                onChange={(e) => handleInputChange('experience', 'duration', e.target.value, index)}
              />
            </div>
            <div className="form-group">
              <label>Description:</label>
              <textarea
                value={exp.description}
                onChange={(e) => handleInputChange('experience', 'description', e.target.value, index)}
                rows="3"
              />
            </div>
          </div>
        ))}
      </div>

      <div className="form-section">
        <div className="section-header">
          <h3><Code size={20} /> Projects</h3>
          <button onClick={() => addSection('projects')} className="add-btn">+ Add</button>
        </div>
        {portfolioData.projects.map((project, index) => (
          <div key={index} className="dynamic-section">
            <div className="section-controls">
              <button onClick={() => removeSection('projects', index)} className="remove-btn">×</button>
            </div>
            <div className="form-group">
              <label>Project Name:</label>
              <input
                type="text"
                value={project.name}
                onChange={(e) => handleInputChange('projects', 'name', e.target.value, index)}
              />
            </div>
            <div className="form-group">
              <label>Technologies:</label>
              <input
                type="text"
                value={project.tech}
                onChange={(e) => handleInputChange('projects', 'tech', e.target.value, index)}
              />
            </div>
            <div className="form-group">
              <label>Description:</label>
              <textarea
                value={project.description}
                onChange={(e) => handleInputChange('projects', 'description', e.target.value, index)}
                rows="3"
              />
            </div>
          </div>
        ))}
      </div>

      <div className="form-section">
        <h3><Award size={20} /> Skills</h3>
        <div className="form-group">
          <label>Skills (comma separated):</label>
          <input
            type="text"
            value={portfolioData.skills.join(', ')}
            onChange={(e) => setPortfolioData(prev => ({
              ...prev,
              skills: e.target.value.split(',').map(skill => skill.trim()).filter(skill => skill)
            }))}
          />
        </div>
      </div>
    </div>
  );

  return (
    <div className="app">
      <div className="app-header">
        <div className="header-content">
          <h1>Student Portfolio Builder</h1>
          <div className="header-controls">
            <button 
              className={`control-btn ${isEditing ? 'active' : ''}`}
              onClick={() => setIsEditing(true)}
            >
              <Edit3 size={18} /> Edit
            </button>
            <button 
              className={`control-btn ${!isEditing ? 'active' : ''}`}
              onClick={() => setIsEditing(false)}
            >
              <Eye size={18} /> Preview
            </button>
            <button className="export-btn" onClick={exportToPDF}>
              <Download size={18} /> Export PDF
            </button>
          </div>
        </div>
      </div>

      <div className="app-content">
        {isEditing ? (
          <div className="editing-layout">
            <div className="editor-panel">
              <EditingPanel />
            </div>
            <div className="preview-panel">
              <div className="preview-header">
                <h3>Live Preview</h3>
              </div>
              <PortfolioPreview />
            </div>
          </div>
        ) : (
          <div className="full-preview">
            <PortfolioPreview />
          </div>
        )}
      </div>
    </div>
  );
};
export default App;