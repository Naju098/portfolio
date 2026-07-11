/* =============================================
   VS CODE PORTFOLIO — INTERACTIVE ENGINE
   ============================================= */

// ---- FILE CONTENT DATA ----
const fileContents = {
    welcome: { type: 'welcome', language: 'Markdown', folder: 'src', icon: 'fas fa-info-circle', iconColor: '#4fc1ff', filename: 'welcome.md' },

    about: {
        type: 'code',
        language: 'TypeScript React',
        folder: 'src',
        icon: 'fab fa-react',
        iconColor: '#61dafb',
        filename: 'about.tsx',
        content: [
            { text: '// About Najuma A — AI Engineer & Full Stack Developer', cls: 'tok-comment' },
            { text: '', cls: '' },
            { text: 'import', cls: 'tok-keyword', rest: [{ text: ' React ', cls: 'tok-plain' }, { text: 'from', cls: 'tok-keyword' }, { text: " '", cls: 'tok-string' }, { text: "react", cls: 'tok-string' }, { text: "';", cls: 'tok-string' }] },
            { text: 'import', cls: 'tok-keyword', rest: [{ text: ' { motion } ', cls: 'tok-plain' }, { text: 'from', cls: 'tok-keyword' }, { text: " '", cls: 'tok-string' }, { text: "framer-motion", cls: 'tok-string' }, { text: "';", cls: 'tok-string' }] },
            { text: '', cls: '' },
            { text: 'interface', cls: 'tok-keyword', rest: [{ text: ' Developer ', cls: 'tok-type' }, { text: '{', cls: 'tok-punctuation' }] },
            { text: '  name', cls: 'tok-property', rest: [{ text: ':        ', cls: 'tok-plain' }, { text: 'string', cls: 'tok-type' }, { text: ';', cls: 'tok-punctuation' }] },
            { text: '  role', cls: 'tok-property', rest: [{ text: ':        ', cls: 'tok-plain' }, { text: 'string', cls: 'tok-type' }, { text: '[];', cls: 'tok-punctuation' }] },
            { text: '  location', cls: 'tok-property', rest: [{ text: ':    ', cls: 'tok-plain' }, { text: 'string', cls: 'tok-type' }, { text: ';', cls: 'tok-punctuation' }] },
            { text: '  passion', cls: 'tok-property', rest: [{ text: ':     ', cls: 'tok-plain' }, { text: 'string', cls: 'tok-type' }, { text: ';', cls: 'tok-punctuation' }] },
            { text: '  interests', cls: 'tok-property', rest: [{ text: ':   ', cls: 'tok-plain' }, { text: 'string', cls: 'tok-type' }, { text: '[];', cls: 'tok-punctuation' }] },
            { text: '}', cls: 'tok-punctuation' },
            { text: '', cls: '' },
            { text: 'const', cls: 'tok-keyword', rest: [{ text: ' najuma', cls: 'tok-variable' }, { text: ': ', cls: 'tok-punctuation' }, { text: 'Developer', cls: 'tok-type' }, { text: ' = {', cls: 'tok-punctuation' }] },
            { text: '  name', cls: 'tok-property', rest: [{ text: ':        ', cls: 'tok-plain' }, { text: '"Najuma A"', cls: 'tok-string' }, { text: ',', cls: 'tok-punctuation' }] },
            { text: '', cls: '' },
            { text: '  role', cls: 'tok-property', rest: [{ text: ': [', cls: 'tok-punctuation' }] },
            { text: '    "AI Engineer"', cls: 'tok-string', rest: [{ text: ',', cls: 'tok-punctuation' }] },
            { text: '    "AI Mentor"', cls: 'tok-string', rest: [{ text: ',', cls: 'tok-punctuation' }] },
            { text: '    "Full Stack Developer"', cls: 'tok-string', rest: [{ text: ',', cls: 'tok-punctuation' }] },
            { text: '    "EdTech Enthusiast"', cls: 'tok-string', rest: [{ text: ',', cls: 'tok-punctuation' }] },
            { text: '    "Content Creator"', cls: 'tok-string' },
            { text: '  ]', cls: 'tok-punctuation', rest: [{ text: ',', cls: 'tok-punctuation' }] },
            { text: '', cls: '' },
            { text: '  location', cls: 'tok-property', rest: [{ text: ':    ', cls: 'tok-plain' }, { text: '"Kochi, Kerala, India"', cls: 'tok-string' }, { text: ',', cls: 'tok-punctuation' }] },
            { text: '', cls: '' },
            { text: '  passion', cls: 'tok-property', rest: [{ text: ':     ', cls: 'tok-plain' }, { text: '"Empowering Learning Through AI"', cls: 'tok-string' }, { text: ',', cls: 'tok-punctuation' }] },
            { text: '', cls: '' },
            { text: '  interests', cls: 'tok-property', rest: [{ text: ': [', cls: 'tok-punctuation' }] },
            { text: '    "Artificial Intelligence"', cls: 'tok-string', rest: [{ text: ',', cls: 'tok-punctuation' }] },
            { text: '    "Generative AI"', cls: 'tok-string', rest: [{ text: ',', cls: 'tok-punctuation' }] },
            { text: '    "Prompt Engineering"', cls: 'tok-string', rest: [{ text: ',', cls: 'tok-punctuation' }] },
            { text: '    "AI Automation"', cls: 'tok-string', rest: [{ text: ',', cls: 'tok-punctuation' }] },
            { text: '    "EdTech"', cls: 'tok-string', rest: [{ text: ',', cls: 'tok-punctuation' }] },
            { text: '    "Digital Learning"', cls: 'tok-string', rest: [{ text: ',', cls: 'tok-punctuation' }] },
            { text: '    "Content Creation"', cls: 'tok-string' },
            { text: '  ]', cls: 'tok-punctuation' },
            { text: '};', cls: 'tok-punctuation' },
            { text: '', cls: '' },
            { text: '// ✨ About Me', cls: 'tok-comment' },
            { text: 'const', cls: 'tok-keyword', rest: [{ text: ' aboutMe', cls: 'tok-variable' }, { text: ' = ', cls: 'tok-operator' }, { text: '`', cls: 'tok-string' }] },
            { text: '  I am an AI Engineer and AI Mentor at Bheemverse Innovations', cls: 'tok-string' },
            { text: '  as well as Bheem Academy, passionate about leveraging artificial', cls: 'tok-string' },
            { text: '  intelligence to solve real-world problems and transform education.', cls: 'tok-string' },
            { text: '', cls: '' },
            { text: '  My work focuses on simplifying AI concepts, mentoring learners,', cls: 'tok-string' },
            { text: '  and helping individuals confidently adopt AI tools for', cls: 'tok-string' },
            { text: '  productivity, innovation, and career growth.', cls: 'tok-string' },
            { text: '', cls: '' },
            { text: '  Alongside my technical role, I enjoy creating educational content,', cls: 'tok-string' },
            { text: '  video presentations, conducting AI training sessions, workshops,', cls: 'tok-string' },
            { text: '  and designing engaging learning experiences that make complex', cls: 'tok-string' },
            { text: '  technologies accessible to everyone.', cls: 'tok-string' },
            { text: '', cls: '' },
            { text: '  I believe that the future belongs to continuous learners, and', cls: 'tok-string' },
            { text: '  I strive to bridge the gap between technology and practical', cls: 'tok-string' },
            { text: '  application.', cls: 'tok-string' },
            { text: '`', cls: 'tok-string', rest: [{ text: ';', cls: 'tok-punctuation' }] },
            { text: '', cls: '' },
            { text: 'export default', cls: 'tok-keyword', rest: [{ text: ' najuma;', cls: 'tok-variable' }] },
        ]
    },

    experience: {
        type: 'code',
        language: 'JSON',
        folder: 'src',
        icon: 'fas fa-briefcase',
        iconColor: '#fbc02d',
        filename: 'experience.json',
        content: [
            { text: '{', cls: 'tok-punctuation' },
            { text: '  "experience"', cls: 'tok-property', rest: [{ text: ': [', cls: 'tok-punctuation' }] },
            { text: '    {', cls: 'tok-punctuation' },
            { text: '      "company"', cls: 'tok-property', rest: [{ text: ':     ', cls: 'tok-plain' }, { text: '"Bheemverse Innovation Pvt Ltd"', cls: 'tok-string' }, { text: ',', cls: 'tok-punctuation' }] },
            { text: '      "position"', cls: 'tok-property', rest: [{ text: ':    ', cls: 'tok-plain' }, { text: '"Artificial Intelligence Engineer"', cls: 'tok-string' }, { text: ',', cls: 'tok-punctuation' }] },
            { text: '      "duration"', cls: 'tok-property', rest: [{ text: ':    ', cls: 'tok-plain' }, { text: '"January 2026 - Present"', cls: 'tok-string' }, { text: ',', cls: 'tok-punctuation' }] },
            { text: '      "tenure"', cls: 'tok-property', rest: [{ text: ':      ', cls: 'tok-plain' }, { text: '"7 months"', cls: 'tok-string' }, { text: ',', cls: 'tok-punctuation' }] },
            { text: '      "location"', cls: 'tok-property', rest: [{ text: ':    ', cls: 'tok-plain' }, { text: '"Kochi, Kerala"', cls: 'tok-string' }, { text: ',', cls: 'tok-punctuation' }] },
            { text: '', cls: '' },
            { text: '      "description"', cls: 'tok-property', rest: [{ text: ': [', cls: 'tok-punctuation' }] },
            { text: '        "AI Engineer and AI Mentor at Bheemverse Innovations"', cls: 'tok-string', rest: [{ text: ',', cls: 'tok-punctuation' }] },
            { text: '        "Also serving at Bheem Academy"', cls: 'tok-string', rest: [{ text: ',', cls: 'tok-punctuation' }] },
            { text: '        "Leveraging AI to solve real-world problems"', cls: 'tok-string', rest: [{ text: ',', cls: 'tok-punctuation' }] },
            { text: '        "Transforming education through AI"', cls: 'tok-string', rest: [{ text: ',', cls: 'tok-punctuation' }] },
            { text: '        "Simplifying AI concepts for learners"', cls: 'tok-string', rest: [{ text: ',', cls: 'tok-punctuation' }] },
            { text: '        "Mentoring individuals in AI adoption"', cls: 'tok-string' },
            { text: '      ]', cls: 'tok-punctuation', rest: [{ text: ',', cls: 'tok-punctuation' }] },
            { text: '', cls: '' },
            { text: '      "responsibilities"', cls: 'tok-property', rest: [{ text: ': [', cls: 'tok-punctuation' }] },
            { text: '        "Creating educational content & video presentations"', cls: 'tok-string', rest: [{ text: ',', cls: 'tok-punctuation' }] },
            { text: '        "Conducting AI training sessions"', cls: 'tok-string', rest: [{ text: ',', cls: 'tok-punctuation' }] },
            { text: '        "Designing & conducting workshops"', cls: 'tok-string', rest: [{ text: ',', cls: 'tok-punctuation' }] },
            { text: '        "Designing engaging learning experiences"', cls: 'tok-string', rest: [{ text: ',', cls: 'tok-punctuation' }] },
            { text: '        "Making complex technologies accessible"', cls: 'tok-string', rest: [{ text: ',', cls: 'tok-punctuation' }] },
            { text: '        "Bridging gap between tech & practical application"', cls: 'tok-string' },
            { text: '      ]', cls: 'tok-punctuation' },
            { text: '    }', cls: 'tok-punctuation' },
            { text: '  ]', cls: 'tok-punctuation' },
            { text: '}', cls: 'tok-punctuation' },
        ]
    },

    skills: {
        type: 'code',
        language: 'Python',
        folder: 'src',
        icon: 'fab fa-python',
        iconColor: '#3572A5',
        filename: 'skills.py',
        content: [
            { text: '"""', cls: 'tok-comment' },
            { text: '🧠 Najuma A — Skills & Expertise', cls: 'tok-comment' },
            { text: 'Empowering Learning Through AI', cls: 'tok-comment' },
            { text: '"""', cls: 'tok-comment' },
            { text: '', cls: '' },
            { text: 'from', cls: 'tok-keyword', rest: [{ text: ' dataclasses ', cls: 'tok-plain' }, { text: 'import', cls: 'tok-keyword' }, { text: ' dataclass', cls: 'tok-decorator' }] },
            { text: 'from', cls: 'tok-keyword', rest: [{ text: ' typing ', cls: 'tok-plain' }, { text: 'import', cls: 'tok-keyword' }, { text: ' List, Dict', cls: 'tok-type' }] },
            { text: '', cls: '' },
            { text: '', cls: '' },
            { text: '@dataclass', cls: 'tok-decorator' },
            { text: 'class', cls: 'tok-keyword', rest: [{ text: ' SkillSet', cls: 'tok-class' }, { text: ':', cls: 'tok-punctuation' }] },
            { text: '    """My professional skill set."""', cls: 'tok-comment' },
            { text: '', cls: '' },
            { text: '    top_skills', cls: 'tok-variable', rest: [{ text: ': List[', cls: 'tok-punctuation' }, { text: 'str', cls: 'tok-type' }, { text: '] = [', cls: 'tok-punctuation' }] },
            { text: '        "☁️  Cloud Computing"', cls: 'tok-string', rest: [{ text: ',', cls: 'tok-punctuation' }] },
            { text: '        "🐳 Containerization"', cls: 'tok-string', rest: [{ text: ',', cls: 'tok-punctuation' }] },
            { text: '        "🏗️  Terraform"', cls: 'tok-string', rest: [{ text: ',', cls: 'tok-punctuation' }] },
            { text: '    ]', cls: 'tok-punctuation' },
            { text: '', cls: '' },
            { text: '    ai_ml', cls: 'tok-variable', rest: [{ text: ': Dict[', cls: 'tok-punctuation' }, { text: 'str, str', cls: 'tok-type' }, { text: '] = {', cls: 'tok-punctuation' }] },
            { text: '        "Artificial Intelligence"', cls: 'tok-string', rest: [{ text: ':  ', cls: 'tok-plain' }, { text: '"██████████ Expert"', cls: 'tok-string' }, { text: ',', cls: 'tok-punctuation' }] },
            { text: '        "Generative AI"', cls: 'tok-string', rest: [{ text: ':          ', cls: 'tok-plain' }, { text: '"██████████ Expert"', cls: 'tok-string' }, { text: ',', cls: 'tok-punctuation' }] },
            { text: '        "Prompt Engineering"', cls: 'tok-string', rest: [{ text: ':     ', cls: 'tok-plain' }, { text: '"█████████░ Advanced"', cls: 'tok-string' }, { text: ',', cls: 'tok-punctuation' }] },
            { text: '        "Machine Learning"', cls: 'tok-string', rest: [{ text: ':      ', cls: 'tok-plain' }, { text: '"█████████░ Advanced"', cls: 'tok-string' }, { text: ',', cls: 'tok-punctuation' }] },
            { text: '        "Deep Learning"', cls: 'tok-string', rest: [{ text: ':        ', cls: 'tok-plain' }, { text: '"████████░░ Advanced"', cls: 'tok-string' }, { text: ',', cls: 'tok-punctuation' }] },
            { text: '    }', cls: 'tok-punctuation' },
            { text: '', cls: '' },
            { text: '    cloud_devops', cls: 'tok-variable', rest: [{ text: ': Dict[', cls: 'tok-punctuation' }, { text: 'str, str', cls: 'tok-type' }, { text: '] = {', cls: 'tok-punctuation' }] },
            { text: '        "Cloud Computing (GCP)"', cls: 'tok-string', rest: [{ text: ':  ', cls: 'tok-plain' }, { text: '"██████████ Expert"', cls: 'tok-string' }, { text: ',', cls: 'tok-punctuation' }] },
            { text: '        "Docker"', cls: 'tok-string', rest: [{ text: ':               ', cls: 'tok-plain' }, { text: '"█████████░ Advanced"', cls: 'tok-string' }, { text: ',', cls: 'tok-punctuation' }] },
            { text: '        "Kubernetes"', cls: 'tok-string', rest: [{ text: ':           ', cls: 'tok-plain' }, { text: '"████████░░ Advanced"', cls: 'tok-string' }, { text: ',', cls: 'tok-punctuation' }] },
            { text: '        "Terraform"', cls: 'tok-string', rest: [{ text: ':            ', cls: 'tok-plain' }, { text: '"████████░░ Advanced"', cls: 'tok-string' }, { text: ',', cls: 'tok-punctuation' }] },
            { text: '    }', cls: 'tok-punctuation' },
            { text: '', cls: '' },
            { text: '    development', cls: 'tok-variable', rest: [{ text: ': Dict[', cls: 'tok-punctuation' }, { text: 'str, str', cls: 'tok-type' }, { text: '] = {', cls: 'tok-punctuation' }] },
            { text: '        "Full Stack Development"', cls: 'tok-string', rest: [{ text: ': ', cls: 'tok-plain' }, { text: '"█████████░ Advanced"', cls: 'tok-string' }, { text: ',', cls: 'tok-punctuation' }] },
            { text: '        "Python"', cls: 'tok-string', rest: [{ text: ':               ', cls: 'tok-plain' }, { text: '"██████████ Expert"', cls: 'tok-string' }, { text: ',', cls: 'tok-punctuation' }] },
            { text: '        "React / TypeScript"', cls: 'tok-string', rest: [{ text: ':   ', cls: 'tok-plain' }, { text: '"████████░░ Advanced"', cls: 'tok-string' }, { text: ',', cls: 'tok-punctuation' }] },
            { text: '        "Node.js"', cls: 'tok-string', rest: [{ text: ':              ', cls: 'tok-plain' }, { text: '"████████░░ Advanced"', cls: 'tok-string' }, { text: ',', cls: 'tok-punctuation' }] },
            { text: '    }', cls: 'tok-punctuation' },
            { text: '', cls: '' },
            { text: '    soft_skills', cls: 'tok-variable', rest: [{ text: ': List[', cls: 'tok-punctuation' }, { text: 'str', cls: 'tok-type' }, { text: '] = [', cls: 'tok-punctuation' }] },
            { text: '        "🎓 AI Mentoring & Training"', cls: 'tok-string', rest: [{ text: ',', cls: 'tok-punctuation' }] },
            { text: '        "🎥 Content Creation & Video Presentation"', cls: 'tok-string', rest: [{ text: ',', cls: 'tok-punctuation' }] },
            { text: '        "🎤 Workshop Facilitation"', cls: 'tok-string', rest: [{ text: ',', cls: 'tok-punctuation' }] },
            { text: '        "📚 EdTech & Digital Learning Design"', cls: 'tok-string', rest: [{ text: ',', cls: 'tok-punctuation' }] },
            { text: '        "🤝 Collaboration & Innovation"', cls: 'tok-string', rest: [{ text: ',', cls: 'tok-punctuation' }] },
            { text: '    ]', cls: 'tok-punctuation' },
            { text: '', cls: '' },
            { text: '', cls: '' },
            { text: 'def', cls: 'tok-keyword', rest: [{ text: ' main', cls: 'tok-function' }, { text: '():', cls: 'tok-punctuation' }] },
            { text: '    skills = SkillSet()', cls: 'tok-plain' },
            { text: '    print', cls: 'tok-function', rest: [{ text: '(', cls: 'tok-punctuation' }, { text: 'f"Top Skills: ', cls: 'tok-string' }, { text: '{skills.top_skills}', cls: 'tok-variable' }, { text: '"', cls: 'tok-string' }, { text: ')', cls: 'tok-punctuation' }] },
            { text: '    return', cls: 'tok-keyword', rest: [{ text: ' skills', cls: 'tok-variable' }] },
            { text: '', cls: '' },
            { text: '', cls: '' },
            { text: 'if', cls: 'tok-keyword', rest: [{ text: ' __name__ == ', cls: 'tok-plain' }, { text: '"__main__"', cls: 'tok-string' }, { text: ':', cls: 'tok-punctuation' }] },
            { text: '    main()', cls: 'tok-plain' },
        ]
    },

    education: {
        type: 'code',
        language: 'Markdown',
        folder: 'src',
        icon: 'fab fa-markdown',
        iconColor: '#519aba',
        filename: 'education.md',
        content: [
            { text: '# 🎓 Education', cls: 'tok-heading' },
            { text: '', cls: '' },
            { text: '## APJ Abdul Kalam Technological University (KTU)', cls: 'tok-heading' },
            { text: '### Thiruvananthapuram, Kerala', cls: 'tok-heading' },
            { text: '', cls: '' },
            { text: '---', cls: 'tok-punctuation' },
            { text: '', cls: '' },
            { text: '**Degree:**       Bachelor of Technology (B.Tech)', cls: 'tok-bold' },
            { text: '**Field:**        Computer Engineering', cls: 'tok-bold' },
            { text: '**Duration:**     April 2018 — June 2022', cls: 'tok-bold' },
            { text: '**University:**   APJ Abdul Kalam Technological University', cls: 'tok-bold' },
            { text: '', cls: '' },
            { text: '---', cls: 'tok-punctuation' },
            { text: '', cls: '' },
            { text: '## 📚 Key Coursework', cls: 'tok-heading' },
            { text: '', cls: '' },
            { text: '- Data Structures & Algorithms', cls: 'tok-plain' },
            { text: '- Operating Systems', cls: 'tok-plain' },
            { text: '- Database Management Systems', cls: 'tok-plain' },
            { text: '- Computer Networks', cls: 'tok-plain' },
            { text: '- Software Engineering', cls: 'tok-plain' },
            { text: '- Machine Learning Fundamentals', cls: 'tok-plain' },
            { text: '- Cloud Computing Architecture', cls: 'tok-plain' },
            { text: '- Artificial Intelligence', cls: 'tok-plain' },
            { text: '', cls: '' },
            { text: '---', cls: 'tok-punctuation' },
            { text: '', cls: '' },
            { text: '## 🏆 Highlights', cls: 'tok-heading' },
            { text: '', cls: '' },
            { text: '> *"The future belongs to continuous learners, and I strive to', cls: 'tok-italic' },
            { text: '> bridge the gap between technology and practical application."*', cls: 'tok-italic' },
            { text: '', cls: '' },
            { text: '- Strong foundation in Computer Science fundamentals', cls: 'tok-plain' },
            { text: '- Early interest in AI and Cloud technologies', cls: 'tok-plain' },
            { text: '- Active participation in tech communities', cls: 'tok-plain' },
            { text: '- Passion for EdTech and digital learning', cls: 'tok-plain' },
        ]
    },

    contact: {
        type: 'code',
        language: 'YAML',
        folder: 'config',
        icon: 'fas fa-at',
        iconColor: '#cb171e',
        filename: 'contact.yaml',
        content: [
            { text: '# ==========================================', cls: 'tok-comment' },
            { text: '#  📬 Contact Information — Najuma A', cls: 'tok-comment' },
            { text: '# ==========================================', cls: 'tok-comment' },
            { text: '', cls: '' },
            { text: 'contact', cls: 'tok-property', rest: [{ text: ':', cls: 'tok-punctuation' }] },
            { text: '  name', cls: 'tok-property', rest: [{ text: ':          ', cls: 'tok-plain' }, { text: '"Najuma A"', cls: 'tok-string' }] },
            { text: '  title', cls: 'tok-property', rest: [{ text: ':         ', cls: 'tok-plain' }, { text: '"AI Engineer | AI Mentor | Full Stack Developer"', cls: 'tok-string' }] },
            { text: '  location', cls: 'tok-property', rest: [{ text: ':      ', cls: 'tok-plain' }, { text: '"Kochi, Kerala, India"', cls: 'tok-string' }] },
            { text: '', cls: '' },
            { text: 'channels', cls: 'tok-property', rest: [{ text: ':', cls: 'tok-punctuation' }] },
            { text: '  mobile', cls: 'tok-property', rest: [{ text: ':        ', cls: 'tok-plain' }, { text: '"9995340447"', cls: 'tok-string' }] },
            { text: '  email', cls: 'tok-property', rest: [{ text: ':         ', cls: 'tok-plain' }, { text: '"najumasuhana@gmail.com"', cls: 'tok-string' }] },
            { text: '', cls: '' },
            { text: 'social', cls: 'tok-property', rest: [{ text: ':', cls: 'tok-punctuation' }] },
            { text: '  linkedin', cls: 'tok-property', rest: [{ text: ':      ', cls: 'tok-plain' }, { text: '"www.linkedin.com/in/najumaa-0498a6387"', cls: 'tok-string' }] },
            { text: '  github', cls: 'tok-property', rest: [{ text: ':        ', cls: 'tok-plain' }, { text: '"github.com/Naju098"', cls: 'tok-string' }] },
            { text: '', cls: '' },
            { text: '# ==========================================', cls: 'tok-comment' },
            { text: '#  💡 Availability', cls: 'tok-comment' },
            { text: '# ==========================================', cls: 'tok-comment' },
            { text: '', cls: '' },
            { text: 'availability', cls: 'tok-property', rest: [{ text: ':', cls: 'tok-punctuation' }] },
            { text: '  status', cls: 'tok-property', rest: [{ text: ':        ', cls: 'tok-plain' }, { text: '"Open to collaborations"', cls: 'tok-string' }] },
            { text: '  open_to', cls: 'tok-property', rest: [{ text: ':', cls: 'tok-punctuation' }] },
            { text: '    - "AI/ML Projects"', cls: 'tok-string' },
            { text: '    - "EdTech Collaborations"', cls: 'tok-string' },
            { text: '    - "Workshop & Training Sessions"', cls: 'tok-string' },
            { text: '    - "Content Creation Partnerships"', cls: 'tok-string' },
            { text: '    - "Full Stack Development"', cls: 'tok-string' },
            { text: '    - "Cloud Architecture Consulting"', cls: 'tok-string' },
            { text: '', cls: '' },
            { text: '# 🚀 Let\'s connect and build something amazing!', cls: 'tok-comment' },
        ]
    },

    certifications: {
        type: 'code',
        language: 'JSON',
        folder: 'config',
        icon: 'fas fa-certificate',
        iconColor: '#c792ea',
        filename: 'certifications.json',
        content: [
            { text: '{', cls: 'tok-punctuation' },
            { text: '  "certifications"', cls: 'tok-property', rest: [{ text: ': [', cls: 'tok-punctuation' }] },
            { text: '    {', cls: 'tok-punctuation' },
            { text: '      "name"', cls: 'tok-property', rest: [{ text: ':          ', cls: 'tok-plain' }, { text: '"Architecting with Google Compute Engine"', cls: 'tok-string' }, { text: ',', cls: 'tok-punctuation' }] },
            { text: '      "type"', cls: 'tok-property', rest: [{ text: ':          ', cls: 'tok-plain' }, { text: '"Specialization"', cls: 'tok-string' }, { text: ',', cls: 'tok-punctuation' }] },
            { text: '      "provider"', cls: 'tok-property', rest: [{ text: ':      ', cls: 'tok-plain' }, { text: '"Google Cloud / Coursera"', cls: 'tok-string' }, { text: ',', cls: 'tok-punctuation' }] },
            { text: '      "status"', cls: 'tok-property', rest: [{ text: ':        ', cls: 'tok-plain' }, { text: '"✅ Completed"', cls: 'tok-string' }, { text: ',', cls: 'tok-punctuation' }] },
            { text: '', cls: '' },
            { text: '      "skills_gained"', cls: 'tok-property', rest: [{ text: ': [', cls: 'tok-punctuation' }] },
            { text: '        "Google Compute Engine Architecture"', cls: 'tok-string', rest: [{ text: ',', cls: 'tok-punctuation' }] },
            { text: '        "Virtual Machines & Networking"', cls: 'tok-string', rest: [{ text: ',', cls: 'tok-punctuation' }] },
            { text: '        "Load Balancing & Autoscaling"', cls: 'tok-string', rest: [{ text: ',', cls: 'tok-punctuation' }] },
            { text: '        "Storage & Database Solutions"', cls: 'tok-string', rest: [{ text: ',', cls: 'tok-punctuation' }] },
            { text: '        "Infrastructure Automation"', cls: 'tok-string', rest: [{ text: ',', cls: 'tok-punctuation' }] },
            { text: '        "Security & Identity Management"', cls: 'tok-string' },
            { text: '      ]', cls: 'tok-punctuation' },
            { text: '    }', cls: 'tok-punctuation' },
            { text: '  ]', cls: 'tok-punctuation', rest: [{ text: ',', cls: 'tok-punctuation' }] },
            { text: '', cls: '' },
            { text: '  "continuous_learning"', cls: 'tok-property', rest: [{ text: ': {', cls: 'tok-punctuation' }] },
            { text: '    "current_focus"', cls: 'tok-property', rest: [{ text: ': [', cls: 'tok-punctuation' }] },
            { text: '      "Advanced AI/ML Techniques"', cls: 'tok-string', rest: [{ text: ',', cls: 'tok-punctuation' }] },
            { text: '      "LLM Fine-tuning & RAG"', cls: 'tok-string', rest: [{ text: ',', cls: 'tok-punctuation' }] },
            { text: '      "AI Automation Pipelines"', cls: 'tok-string', rest: [{ text: ',', cls: 'tok-punctuation' }] },
            { text: '      "Cloud-Native Development"', cls: 'tok-string' },
            { text: '    ]', cls: 'tok-punctuation' },
            { text: '  }', cls: 'tok-punctuation' },
            { text: '}', cls: 'tok-punctuation' },
        ]
    },

    readme: {
        type: 'code',
        language: 'Markdown',
        folder: '',
        icon: 'fab fa-markdown',
        iconColor: '#519aba',
        filename: 'README.md',
        content: [
            { text: '# 👋 Najuma A — Portfolio', cls: 'tok-heading' },
            { text: '', cls: '' },
            { text: '> AI Engineer | AI Mentor | Full Stack Developer', cls: 'tok-italic' },
            { text: '> EdTech Enthusiast | Content Creator', cls: 'tok-italic' },
            { text: '> *Empowering Learning Through AI*', cls: 'tok-italic' },
            { text: '', cls: '' },
            { text: '---', cls: 'tok-punctuation' },
            { text: '', cls: '' },
            { text: '## 🚀 Quick Start', cls: 'tok-heading' },
            { text: '', cls: '' },
            { text: '```bash', cls: 'tok-punctuation' },
            { text: 'git clone https://github.com/Naju098/portfolio.git', cls: 'tok-string' },
            { text: 'cd portfolio', cls: 'tok-string' },
            { text: 'npm install', cls: 'tok-string' },
            { text: 'npm run dev', cls: 'tok-string' },
            { text: '```', cls: 'tok-punctuation' },
            { text: '', cls: '' },
            { text: '## 📁 Project Structure', cls: 'tok-heading' },
            { text: '', cls: '' },
            { text: '```', cls: 'tok-punctuation' },
            { text: 'najuma-portfolio/', cls: 'tok-plain' },
            { text: '├── src/', cls: 'tok-plain' },
            { text: '│   ├── about.tsx          # About me', cls: 'tok-plain' },
            { text: '│   ├── experience.json    # Work experience', cls: 'tok-plain' },
            { text: '│   ├── skills.py          # Skills & expertise', cls: 'tok-plain' },
            { text: '│   └── education.md       # Education', cls: 'tok-plain' },
            { text: '├── config/', cls: 'tok-plain' },
            { text: '│   ├── contact.yaml       # Contact info', cls: 'tok-plain' },
            { text: '│   └── certifications.json # Certifications', cls: 'tok-plain' },
            { text: '└── README.md              # This file', cls: 'tok-plain' },
            { text: '```', cls: 'tok-punctuation' },
            { text: '', cls: '' },
            { text: '## 🔗 Links', cls: 'tok-heading' },
            { text: '', cls: '' },
            { text: '- 📧 Email: najumasuhana@gmail.com', cls: 'tok-plain' },
            { text: '- 🔗 LinkedIn: linkedin.com/in/najumaa-0498a6387', cls: 'tok-plain' },
            { text: '- 🐙 GitHub: github.com/Naju098', cls: 'tok-plain' },
            { text: '- 📱 Mobile: 9995340447', cls: 'tok-plain' },
            { text: '', cls: '' },
            { text: '## 📄 License', cls: 'tok-heading' },
            { text: '', cls: '' },
            { text: 'MIT © Najuma A', cls: 'tok-plain' },
            { text: '', cls: '' },
            { text: '---', cls: 'tok-punctuation' },
            { text: '', cls: '' },
            { text: '*Built with ❤️ and a passion for technology & education.*', cls: 'tok-italic' },
        ]
    }
};


// ---- STATE ----
let openTabs = ['welcome'];
let activeFile = 'welcome';
let activePanel = 'explorer';
let terminalHistory = [];
let terminalHistoryIndex = -1;
let isTerminalCollapsed = false;
let activeLine = -1;

// ---- DOM REFERENCES ----
const codeArea = document.getElementById('codeArea');
const tabBar = document.getElementById('tabBar');
const breadcrumb = document.getElementById('breadcrumb');
const terminalOutput = document.getElementById('terminalOutput');
const terminalInput = document.getElementById('terminalInput');
const commandPaletteOverlay = document.getElementById('commandPaletteOverlay');
const commandInput = document.getElementById('commandInput');
const commandList = document.getElementById('commandList');
const searchInput = document.getElementById('searchInput');
const searchResults = document.getElementById('searchResults');
const editorContent = document.getElementById('editorContent');


// =============================================
// FILE RENDERING
// =============================================
function renderFile(fileKey) {
    const file = fileContents[fileKey];
    if (!file) return;

    activeFile = fileKey;

    // Update tab bar
    if (!openTabs.includes(fileKey)) {
        openTabs.push(fileKey);
    }
    renderTabs();

    // Update breadcrumb
    const parts = [];
    if (file.folder) parts.push(file.folder);
    parts.push(file.filename);
    breadcrumb.innerHTML = parts.map((p, i) =>
        `<span>${p}</span>${i < parts.length - 1 ? '<i class="fas fa-chevron-right"></i>' : ''}`
    ).join('');

    // Update file language in status bar
    document.getElementById('fileLanguage').querySelector('span').textContent = file.language;

    // Update active file in explorer
    document.querySelectorAll('.tree-item.file').forEach(el => {
        el.classList.toggle('active', el.dataset.file === fileKey);
    });

    // Render content
    if (file.type === 'welcome') {
        renderWelcomePage();
    } else {
        renderCodeContent(file);
    }

    // Update cursor position
    document.getElementById('cursorPosition').querySelector('span').textContent = 'Ln 1, Col 1';

    // Update minimap
    updateMinimap();

    // Scroll to top
    editorContent.scrollTop = 0;
}

function renderWelcomePage() {
    codeArea.innerHTML = `
        <div class="welcome-page">
            <div class="welcome-logo">N</div>
            <h1 class="welcome-title">Welcome, I'm <strong>Najuma A</strong></h1>
            <p class="welcome-subtitle">
                AI Engineer · AI Mentor · Full Stack Developer · EdTech Enthusiast · Content Creator
                <br><br>
                <em>Empowering Learning Through AI</em> — Based in Kochi, Kerala 🇮🇳
            </p>
            <div class="welcome-badges">
                <div class="welcome-badge"><i class="fas fa-brain" style="color:#ff6f00"></i> AI/ML</div>
                <div class="welcome-badge"><i class="fas fa-cloud" style="color:#4285f4"></i> Cloud</div>
                <div class="welcome-badge"><i class="fab fa-docker" style="color:#0db7ed"></i> Docker</div>
                <div class="welcome-badge"><i class="fas fa-layer-group" style="color:#7b42bc"></i> Terraform</div>
                <div class="welcome-badge"><i class="fas fa-code" style="color:#61dafb"></i> Full Stack</div>
                <div class="welcome-badge"><i class="fas fa-graduation-cap" style="color:#e91e63"></i> EdTech</div>
            </div>
            <div class="welcome-actions">
                <div class="welcome-action" data-file="about">
                    <div class="welcome-action-icon" style="background: linear-gradient(135deg, #61dafb, #21a1f1);">
                        <i class="fas fa-user"></i>
                    </div>
                    <div class="welcome-action-text">
                        <span>About Me</span>
                        <span>Learn about my journey and passion</span>
                    </div>
                </div>
                <div class="welcome-action" data-file="experience">
                    <div class="welcome-action-icon" style="background: linear-gradient(135deg, #fbc02d, #ff8f00);">
                        <i class="fas fa-briefcase"></i>
                    </div>
                    <div class="welcome-action-text">
                        <span>Experience</span>
                        <span>View my professional journey</span>
                    </div>
                </div>
                <div class="welcome-action" data-file="skills">
                    <div class="welcome-action-icon" style="background: linear-gradient(135deg, #4ec9b0, #0cce6b);">
                        <i class="fas fa-tools"></i>
                    </div>
                    <div class="welcome-action-text">
                        <span>Skills & Expertise</span>
                        <span>Explore my technical toolkit</span>
                    </div>
                </div>
                <div class="welcome-action" data-file="contact">
                    <div class="welcome-action-icon" style="background: linear-gradient(135deg, #c586c0, #e040fb);">
                        <i class="fas fa-envelope"></i>
                    </div>
                    <div class="welcome-action-text">
                        <span>Contact</span>
                        <span>Get in touch with me</span>
                    </div>
                </div>
            </div>
            <div class="welcome-shortcut">
                Tip: Press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>P</kbd> for Command Palette &nbsp;·&nbsp; 
                Type commands in the terminal below
            </div>
        </div>
    `;

    // Attach click handlers to welcome actions
    document.querySelectorAll('.welcome-action').forEach(el => {
        el.addEventListener('click', () => {
            const file = el.dataset.file;
            if (file) renderFile(file);
        });
    });
}

function renderCodeContent(file) {
    const lines = file.content.map((line, i) => {
        const lineNum = i + 1;
        let content = '';
        if (line.text) {
            content += `<span class="${line.cls}">${escapeHtml(line.text)}</span>`;
        }
        if (line.rest) {
            line.rest.forEach(r => {
                content += `<span class="${r.cls}">${escapeHtml(r.text)}</span>`;
            });
        }
        return `<div class="code-line" data-line="${lineNum}">
            <span class="line-number">${lineNum}</span>
            <span class="line-content">${content || '&nbsp;'}</span>
        </div>`;
    }).join('');

    codeArea.innerHTML = lines;
    codeArea.classList.add('fade-in');

    // Click on line to highlight
    codeArea.querySelectorAll('.code-line').forEach(el => {
        el.addEventListener('click', () => {
            codeArea.querySelectorAll('.code-line').forEach(l => l.classList.remove('active-line'));
            el.classList.add('active-line');
            const ln = el.dataset.line;
            document.getElementById('cursorPosition').querySelector('span').textContent = `Ln ${ln}, Col 1`;
        });
    });
}

function escapeHtml(text) {
    return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}


// =============================================
// TAB MANAGEMENT
// =============================================
function renderTabs() {
    tabBar.innerHTML = openTabs.map(key => {
        const file = fileContents[key];
        if (!file) return '';
        return `<div class="tab ${key === activeFile ? 'active' : ''}" data-file="${key}">
            <i class="${file.icon}" style="color: ${file.iconColor};"></i>
            <span>${file.filename}</span>
            <button class="tab-close" data-file="${key}"><i class="fas fa-times"></i></button>
        </div>`;
    }).join('');

    // Tab click
    tabBar.querySelectorAll('.tab').forEach(tab => {
        tab.addEventListener('click', (e) => {
            if (e.target.closest('.tab-close')) return;
            renderFile(tab.dataset.file);
        });
    });

    // Tab close
    tabBar.querySelectorAll('.tab-close').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            closeTab(btn.dataset.file);
        });
    });
}

function closeTab(fileKey) {
    const idx = openTabs.indexOf(fileKey);
    if (idx === -1) return;
    openTabs.splice(idx, 1);

    if (openTabs.length === 0) {
        openTabs.push('welcome');
        renderFile('welcome');
    } else if (activeFile === fileKey) {
        const newIdx = Math.min(idx, openTabs.length - 1);
        renderFile(openTabs[newIdx]);
    } else {
        renderTabs();
    }
}


// =============================================
// SIDEBAR & ACTIVITY BAR
// =============================================
document.querySelectorAll('.activity-icon[data-panel]').forEach(icon => {
    icon.addEventListener('click', () => {
        const panel = icon.dataset.panel;
        const sidebar = document.getElementById('sidebar');

        if (activePanel === panel) {
            // Toggle sidebar visibility
            sidebar.style.display = sidebar.style.display === 'none' ? '' : 'none';
            icon.classList.toggle('active');
            return;
        }

        activePanel = panel;
        sidebar.style.display = '';

        // Update icons
        document.querySelectorAll('.activity-icon[data-panel]').forEach(i => i.classList.remove('active'));
        icon.classList.add('active');

        // Update panels
        document.querySelectorAll('.sidebar-panel').forEach(p => p.classList.remove('active'));
        const panelEl = document.getElementById(`panel-${panel}`);
        if (panelEl) {
            panelEl.classList.add('active');
            panelEl.classList.add('slide-in-left');
        }
    });
});

// File tree click
document.querySelectorAll('.tree-item.file').forEach(item => {
    item.addEventListener('click', () => {
        const file = item.dataset.file;
        if (file) renderFile(file);
    });
});

// Folder toggle
document.querySelectorAll('.tree-item.folder').forEach(folder => {
    folder.addEventListener('click', () => {
        const targetId = folder.dataset.toggle;
        const target = document.getElementById(targetId);
        if (!target) return;

        const isCollapsed = target.classList.contains('collapsed');
        target.classList.toggle('collapsed');

        const chevron = folder.querySelector('i:first-child');
        const folderIcon = folder.querySelector('.folder-icon');

        if (isCollapsed) {
            chevron.className = 'fas fa-chevron-down';
            folderIcon.className = 'fas fa-folder-open folder-icon';
            folder.classList.add('open');
        } else {
            chevron.className = 'fas fa-chevron-right';
            folderIcon.className = 'fas fa-folder folder-icon';
            folder.classList.remove('open');
        }
    });
});

// Section toggle
document.querySelectorAll('.section-header').forEach(header => {
    header.addEventListener('click', () => {
        const targetId = header.dataset.toggle;
        const target = document.getElementById(targetId);
        if (!target) return;

        const isCollapsed = target.classList.contains('collapsed');
        target.classList.toggle('collapsed');

        const chevron = header.querySelector('i');
        chevron.className = isCollapsed ? 'fas fa-chevron-down' : 'fas fa-chevron-right';
    });
});


// =============================================
// SIDEBAR RESIZE
// =============================================
const sidebarResize = document.getElementById('sidebarResize');
const sidebar = document.getElementById('sidebar');
let isResizingSidebar = false;

sidebarResize.addEventListener('mousedown', (e) => {
    isResizingSidebar = true;
    sidebarResize.classList.add('active');
    document.body.style.cursor = 'col-resize';
    document.body.style.userSelect = 'none';
    e.preventDefault();
});

document.addEventListener('mousemove', (e) => {
    if (!isResizingSidebar) return;
    const activityWidth = document.getElementById('activityBar').offsetWidth;
    const newWidth = e.clientX - activityWidth;
    if (newWidth >= 180 && newWidth <= 500) {
        sidebar.style.width = newWidth + 'px';
    }
});

document.addEventListener('mouseup', () => {
    if (isResizingSidebar) {
        isResizingSidebar = false;
        sidebarResize.classList.remove('active');
        document.body.style.cursor = '';
        document.body.style.userSelect = '';
    }
});


// =============================================
// TERMINAL RESIZE
// =============================================
const terminalResize = document.getElementById('terminalResize');
const terminal = document.getElementById('terminal');
let isResizingTerminal = false;
let startY, startHeight;

terminalResize.addEventListener('mousedown', (e) => {
    isResizingTerminal = true;
    startY = e.clientY;
    startHeight = terminal.offsetHeight;
    terminalResize.classList.add('active');
    document.body.style.cursor = 'row-resize';
    document.body.style.userSelect = 'none';
    e.preventDefault();
});

document.addEventListener('mousemove', (e) => {
    if (!isResizingTerminal) return;
    const diff = startY - e.clientY;
    const newHeight = startHeight + diff;
    if (newHeight >= 100 && newHeight <= window.innerHeight * 0.5) {
        terminal.style.height = newHeight + 'px';
    }
});

document.addEventListener('mouseup', () => {
    if (isResizingTerminal) {
        isResizingTerminal = false;
        terminalResize.classList.remove('active');
        document.body.style.cursor = '';
        document.body.style.userSelect = '';
    }
});


// =============================================
// TERMINAL
// =============================================
const terminalCommands = {
    help: () => [
        '<span class="term-cyan term-bold">Available commands:</span>',
        '',
        '  <span class="term-green">about</span>        — Learn about Najuma',
        '  <span class="term-green">skills</span>       — View technical skills',
        '  <span class="term-green">experience</span>   — View work experience',
        '  <span class="term-green">education</span>    — View education',
        '  <span class="term-green">contact</span>      — Get contact information',
        '  <span class="term-green">certifications</span> — View certifications',
        '  <span class="term-green">open</span> &lt;file&gt;  — Open a file (about, skills, etc.)',
        '  <span class="term-green">ls</span>           — List project files',
        '  <span class="term-green">whoami</span>       — Who is this?',
        '  <span class="term-green">date</span>         — Show current date',
        '  <span class="term-green">theme</span>        — Toggle light/dark theme',
        '  <span class="term-green">neofetch</span>     — System info (portfolio style)',
        '  <span class="term-green">clear</span>        — Clear terminal',
        '  <span class="term-green">help</span>         — Show this message',
    ],

    about: () => {
        renderFile('about');
        return ['<span class="term-blue">→ Opened about.tsx</span>'];
    },

    skills: () => {
        renderFile('skills');
        return ['<span class="term-blue">→ Opened skills.py</span>'];
    },

    experience: () => {
        renderFile('experience');
        return ['<span class="term-blue">→ Opened experience.json</span>'];
    },

    education: () => {
        renderFile('education');
        return ['<span class="term-blue">→ Opened education.md</span>'];
    },

    contact: () => {
        renderFile('contact');
        return ['<span class="term-blue">→ Opened contact.yaml</span>'];
    },

    certifications: () => {
        renderFile('certifications');
        return ['<span class="term-blue">→ Opened certifications.json</span>'];
    },

    whoami: () => [
        '<span class="term-cyan">Najuma A</span>',
        '<span class="term-gray">AI Engineer | AI Mentor | Full Stack Developer</span>',
        '<span class="term-gray">📍 Kochi, Kerala, India</span>',
    ],

    date: () => [
        `<span class="term-yellow">${new Date().toLocaleString()}</span>`
    ],

    ls: () => [
        '<span class="term-blue term-bold">src/</span>',
        '  welcome.md    about.tsx    experience.json',
        '  skills.py     education.md',
        '<span class="term-blue term-bold">config/</span>',
        '  contact.yaml  certifications.json',
        'README.md',
    ],

    neofetch: () => [
        '',
        '<span class="term-cyan">        ████████████        </span>   <span class="term-cyan term-bold">najuma</span><span class="term-gray">@</span><span class="term-cyan term-bold">portfolio</span>',
        '<span class="term-cyan">      ████████████████      </span>   ─────────────────',
        '<span class="term-cyan">    ████</span><span class="term-blue">████████████</span><span class="term-cyan">████    </span>   <span class="term-cyan">Name:</span>    Najuma A',
        '<span class="term-cyan">   ████</span><span class="term-blue">██████████████</span><span class="term-cyan">████   </span>   <span class="term-cyan">Role:</span>    AI Engineer',
        '<span class="term-cyan">  ████</span><span class="term-blue">████████████████</span><span class="term-cyan">████  </span>   <span class="term-cyan">Company:</span> Bheemverse Innovation',
        '<span class="term-cyan">  ████</span><span class="term-blue">████████████████</span><span class="term-cyan">████  </span>   <span class="term-cyan">Location:</span> Kochi, Kerala 🇮🇳',
        '<span class="term-cyan">  ████</span><span class="term-blue">████████████████</span><span class="term-cyan">████  </span>   <span class="term-cyan">Uptime:</span>  7 months',
        '<span class="term-cyan">   ████</span><span class="term-blue">██████████████</span><span class="term-cyan">████   </span>   <span class="term-cyan">Skills:</span>  AI, Cloud, DevOps',
        '<span class="term-cyan">    ████</span><span class="term-blue">████████████</span><span class="term-cyan">████    </span>   <span class="term-cyan">Editor:</span>  VS Code (obviously)',
        '<span class="term-cyan">      ████████████████      </span>   <span class="term-cyan">Theme:</span>   One Dark Pro',
        '<span class="term-cyan">        ████████████        </span>   <span class="term-cyan">Font:</span>    JetBrains Mono',
        '',
    ],

    theme: () => {
        document.body.classList.toggle('light-theme');
        const isLight = document.body.classList.contains('light-theme');
        const themeIcon = document.getElementById('themeToggle').querySelector('i');
        themeIcon.className = isLight ? 'fas fa-sun' : 'fas fa-moon';
        return [`<span class="term-yellow">Theme switched to ${isLight ? 'Light' : 'Dark'} mode</span>`];
    },

    clear: () => {
        terminalOutput.innerHTML = '';
        return [];
    },

    open: (args) => {
        const file = args[0];
        if (!file) return ['<span class="term-red">Usage: open &lt;filename&gt;</span>', 'Try: open about, open skills, etc.'];
        const fileMap = {
            'about': 'about', 'about.tsx': 'about',
            'experience': 'experience', 'experience.json': 'experience',
            'skills': 'skills', 'skills.py': 'skills',
            'education': 'education', 'education.md': 'education',
            'contact': 'contact', 'contact.yaml': 'contact',
            'certifications': 'certifications', 'certifications.json': 'certifications',
            'readme': 'readme', 'README.md': 'readme', 'readme.md': 'readme',
            'welcome': 'welcome', 'welcome.md': 'welcome',
        };
        const key = fileMap[file] || fileMap[file.toLowerCase()];
        if (key) {
            renderFile(key);
            return [`<span class="term-blue">→ Opened ${fileContents[key].filename}</span>`];
        }
        return [`<span class="term-red">File not found: ${escapeHtml(file)}</span>`];
    },

    cd: () => ['<span class="term-gray">Nice try! This is a portfolio, not a real filesystem 😄</span>'],
    pwd: () => ['<span class="term-blue">/home/najuma/portfolio</span>'],
    cat: (args) => terminalCommands.open(args),
    vim: () => ['<span class="term-yellow">⚠️ Exiting vim... just kidding, you can never leave vim.</span>'],
    sudo: () => ['<span class="term-red">Permission denied: You are not Najuma 😎</span>'],
    npm: (args) => {
        if (args[0] === 'run' && args[1] === 'dev') {
            return [
                '<span class="term-gray">  VITE v5.2.0  ready in 420 ms</span>',
                '',
                '  <span class="term-green">➜</span>  <span class="term-bold">Local:</span>   <span class="term-cyan">http://localhost:5173/</span>',
                '  <span class="term-green">➜</span>  <span class="term-bold">Network:</span> <span class="term-cyan">http://192.168.1.42:5173/</span>',
                '',
                '<span class="term-green">Portfolio is already running! 🚀</span>',
            ];
        }
        if (args[0] === 'install') return ['<span class="term-green">✓ All packages already installed!</span>'];
        return ['<span class="term-gray">Usage: npm run dev | npm install</span>'];
    },
    git: (args) => {
        if (args[0] === 'status') return [
            '<span class="term-green">On branch main</span>',
            'Your branch is up to date with \'origin/main\'.',
            '',
            'nothing to commit, working tree clean',
        ];
        if (args[0] === 'log') return [
            '<span class="term-yellow">commit a1b2c3d</span> <span class="term-green">(HEAD -> main, origin/main)</span>',
            'Author: Najuma A <najumasuhana@gmail.com>',
            'Date:   Today',
            '',
            '    feat: deployed portfolio v2.0',
        ];
        return ['<span class="term-gray">Try: git status, git log</span>'];
    },
    echo: (args) => [args.join(' ')],
    python: () => [
        '<span class="term-yellow">Python 3.12.0</span>',
        '<span class="term-gray">>>> This is a portfolio terminal, not Python REPL 😊</span>',
        '<span class="term-gray">>>> Type "help" for available commands</span>',
    ],
    exit: () => ['<span class="term-gray">You can check out any time you like, but you can never leave 🎵</span>'],
};

// Initial terminal welcome
function initTerminal() {
    appendTerminalOutput([
        '<span class="term-cyan term-bold">╔════════════════════════════════════════════╗</span>',
        '<span class="term-cyan term-bold">║</span>  Welcome to <span class="term-green term-bold">Najuma\'s Portfolio Terminal</span>     <span class="term-cyan term-bold">║</span>',
        '<span class="term-cyan term-bold">║</span>  Type <span class="term-yellow">help</span> to see available commands       <span class="term-cyan term-bold">║</span>',
        '<span class="term-cyan term-bold">╚════════════════════════════════════════════╝</span>',
        '',
    ]);
}

function appendTerminalOutput(lines) {
    lines.forEach(line => {
        const div = document.createElement('div');
        div.className = 'terminal-output-line';
        div.innerHTML = line;
        terminalOutput.appendChild(div);
    });
    const termBody = document.getElementById('terminalBody');
    termBody.scrollTop = termBody.scrollHeight;
}

terminalInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        const input = terminalInput.value.trim();
        terminalInput.value = '';

        if (!input) return;

        // Add command echo
        appendTerminalOutput([`<span class="term-green">najuma@portfolio:~$</span> ${escapeHtml(input)}`]);

        // Parse command
        const parts = input.split(/\s+/);
        const cmd = parts[0].toLowerCase();
        const args = parts.slice(1);

        // Store in history
        terminalHistory.push(input);
        terminalHistoryIndex = terminalHistory.length;

        // Execute
        const handler = terminalCommands[cmd];
        if (handler) {
            const output = handler(args);
            if (output && output.length > 0) {
                appendTerminalOutput(output);
            }
        } else {
            appendTerminalOutput([
                `<span class="term-red">Command not found: ${escapeHtml(cmd)}</span>`,
                '<span class="term-gray">Type "help" for available commands</span>',
            ]);
        }
    } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (terminalHistoryIndex > 0) {
            terminalHistoryIndex--;
            terminalInput.value = terminalHistory[terminalHistoryIndex];
        }
    } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (terminalHistoryIndex < terminalHistory.length - 1) {
            terminalHistoryIndex++;
            terminalInput.value = terminalHistory[terminalHistoryIndex];
        } else {
            terminalHistoryIndex = terminalHistory.length;
            terminalInput.value = '';
        }
    } else if (e.key === 'Tab') {
        e.preventDefault();
        const input = terminalInput.value.trim().toLowerCase();
        const cmds = Object.keys(terminalCommands);
        const match = cmds.find(c => c.startsWith(input));
        if (match) terminalInput.value = match;
    }
});

// Clear terminal
document.getElementById('clearTerminal').addEventListener('click', () => {
    terminalOutput.innerHTML = '';
});

// Toggle terminal
document.getElementById('toggleTerminal').addEventListener('click', () => {
    isTerminalCollapsed = !isTerminalCollapsed;
    terminal.classList.toggle('collapsed', isTerminalCollapsed);
    const icon = document.getElementById('toggleTerminal').querySelector('i');
    icon.className = isTerminalCollapsed ? 'fas fa-chevron-up' : 'fas fa-chevron-down';
});

// Click on terminal body to focus input
document.getElementById('terminalBody').addEventListener('click', () => {
    terminalInput.focus();
});


// =============================================
// COMMAND PALETTE
// =============================================
const commands = [
    { icon: 'fas fa-file', text: 'Open: about.tsx', action: () => renderFile('about') },
    { icon: 'fas fa-file', text: 'Open: experience.json', action: () => renderFile('experience') },
    { icon: 'fas fa-file', text: 'Open: skills.py', action: () => renderFile('skills') },
    { icon: 'fas fa-file', text: 'Open: education.md', action: () => renderFile('education') },
    { icon: 'fas fa-file', text: 'Open: contact.yaml', action: () => renderFile('contact') },
    { icon: 'fas fa-file', text: 'Open: certifications.json', action: () => renderFile('certifications') },
    { icon: 'fas fa-file', text: 'Open: README.md', action: () => renderFile('readme') },
    { icon: 'fas fa-file', text: 'Open: welcome.md', action: () => renderFile('welcome') },
    { icon: 'fas fa-moon', text: 'Toggle Theme (Light/Dark)', action: () => { terminalCommands.theme(); } },
    { icon: 'fas fa-terminal', text: 'Toggle Terminal', action: () => { document.getElementById('toggleTerminal').click(); } },
    { icon: 'fas fa-envelope', text: 'Open Contact Panel', action: () => { document.querySelector('.activity-icon[data-panel="contact"]').click(); } },
    { icon: 'fab fa-github', text: 'Open GitHub Profile', action: () => window.open('https://github.com/Naju098', '_blank') },
    { icon: 'fab fa-linkedin', text: 'Open LinkedIn Profile', action: () => window.open('https://www.linkedin.com/in/najumaa-0498a6387', '_blank') },
    { icon: 'fas fa-envelope', text: 'Send Email', action: () => window.open('mailto:najumasuhana@gmail.com') },
];

function openCommandPalette() {
    commandPaletteOverlay.classList.add('active');
    commandInput.value = '';
    commandInput.focus();
    renderCommandList('');
}

function closeCommandPalette() {
    commandPaletteOverlay.classList.remove('active');
}

function renderCommandList(filter) {
    const filtered = commands.filter(c =>
        c.text.toLowerCase().includes(filter.toLowerCase())
    );
    commandList.innerHTML = filtered.map((c, i) => `
        <div class="command-item ${i === 0 ? 'selected' : ''}" data-index="${i}">
            <i class="${c.icon}"></i>
            <span class="command-item-text">${c.text}</span>
        </div>
    `).join('');

    commandList.querySelectorAll('.command-item').forEach(item => {
        item.addEventListener('click', () => {
            const idx = parseInt(item.dataset.index);
            if (filtered[idx]) {
                filtered[idx].action();
                closeCommandPalette();
            }
        });
    });
}

commandInput.addEventListener('input', () => {
    renderCommandList(commandInput.value);
});

commandInput.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeCommandPalette();
    if (e.key === 'Enter') {
        const selected = commandList.querySelector('.command-item.selected');
        if (selected) selected.click();
    }
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        const items = commandList.querySelectorAll('.command-item');
        let selectedIdx = -1;
        items.forEach((item, i) => { if (item.classList.contains('selected')) selectedIdx = i; });
        items.forEach(item => item.classList.remove('selected'));

        if (e.key === 'ArrowDown') selectedIdx = Math.min(selectedIdx + 1, items.length - 1);
        else selectedIdx = Math.max(selectedIdx - 1, 0);

        if (items[selectedIdx]) {
            items[selectedIdx].classList.add('selected');
            items[selectedIdx].scrollIntoView({ block: 'nearest' });
        }
    }
});

commandPaletteOverlay.addEventListener('click', (e) => {
    if (e.target === commandPaletteOverlay) closeCommandPalette();
});


// =============================================
// SEARCH
// =============================================
searchInput.addEventListener('input', () => {
    const query = searchInput.value.trim().toLowerCase();
    if (!query) {
        searchResults.innerHTML = '<p class="search-hint">Type to search across all files...</p>';
        return;
    }

    const results = [];
    Object.entries(fileContents).forEach(([key, file]) => {
        if (file.type === 'welcome') return;
        if (!file.content) return;
        file.content.forEach((line, i) => {
            const fullText = line.text + (line.rest ? line.rest.map(r => r.text).join('') : '');
            if (fullText.toLowerCase().includes(query)) {
                results.push({
                    file: file.filename,
                    fileKey: key,
                    line: i + 1,
                    text: fullText,
                    query
                });
            }
        });
    });

    if (results.length === 0) {
        searchResults.innerHTML = '<p class="search-hint">No results found.</p>';
        return;
    }

    searchResults.innerHTML = results.slice(0, 20).map(r => {
        const highlighted = escapeHtml(r.text).replace(
            new RegExp(`(${escapeRegExp(r.query)})`, 'gi'),
            '<span class="highlight">$1</span>'
        );
        return `<div class="search-result-item" data-file="${r.fileKey}">
            <div class="search-result-file">${r.file}:${r.line}</div>
            <div class="search-result-line">${highlighted}</div>
        </div>`;
    }).join('');

    searchResults.querySelectorAll('.search-result-item').forEach(item => {
        item.addEventListener('click', () => {
            renderFile(item.dataset.file);
        });
    });
});

function escapeRegExp(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}


// =============================================
// MINIMAP
// =============================================
function updateMinimap() {
    const minimapContent = document.getElementById('minimapContent');
    const minimapSlider = document.getElementById('minimapSlider');
    if (!minimapContent) return;

    // Simple minimap: just create thin lines representing code
    const lines = codeArea.querySelectorAll('.code-line');
    let html = '';
    lines.forEach(line => {
        const content = line.querySelector('.line-content');
        if (content) {
            const width = Math.min(content.textContent.length * 2, 100);
            html += `<div style="height:3px;width:${width}px;background:var(--text-muted);margin:1px 0;opacity:0.3;"></div>`;
        }
    });
    minimapContent.innerHTML = html;

    // Update slider position on scroll
    updateMinimapSlider();
}

function updateMinimapSlider() {
    const minimapSlider = document.getElementById('minimapSlider');
    if (!editorContent || !minimapSlider) return;

    const scrollRatio = editorContent.scrollTop / (editorContent.scrollHeight - editorContent.clientHeight || 1);
    const minimapHeight = document.getElementById('minimap').offsetHeight;
    const sliderHeight = Math.max(20, (editorContent.clientHeight / editorContent.scrollHeight) * minimapHeight);

    minimapSlider.style.height = sliderHeight + 'px';
    minimapSlider.style.top = scrollRatio * (minimapHeight - sliderHeight) + 'px';
}

editorContent.addEventListener('scroll', updateMinimapSlider);


// =============================================
// THEME TOGGLE
// =============================================
document.getElementById('themeToggle').addEventListener('click', () => {
    terminalCommands.theme();
});


// =============================================
// KEYBOARD SHORTCUTS
// =============================================
document.addEventListener('keydown', (e) => {
    // Ctrl+Shift+P — Command Palette
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'P') {
        e.preventDefault();
        openCommandPalette();
    }
    // Ctrl+P — Quick file open
    if ((e.ctrlKey || e.metaKey) && !e.shiftKey && e.key === 'p') {
        e.preventDefault();
        openCommandPalette();
    }
    // Ctrl+B — Toggle sidebar
    if ((e.ctrlKey || e.metaKey) && e.key === 'b') {
        e.preventDefault();
        sidebar.style.display = sidebar.style.display === 'none' ? '' : 'none';
    }
    // Ctrl+` — Toggle terminal
    if ((e.ctrlKey || e.metaKey) && e.key === '`') {
        e.preventDefault();
        document.getElementById('toggleTerminal').click();
    }
    // Escape — Close command palette
    if (e.key === 'Escape') {
        closeCommandPalette();
    }
    // Ctrl+W — Close active tab
    if ((e.ctrlKey || e.metaKey) && e.key === 'w') {
        e.preventDefault();
        closeTab(activeFile);
    }
});


// =============================================
// NOTIFICATION
// =============================================
document.getElementById('closeNotification').addEventListener('click', () => {
    document.getElementById('welcomeNotification').classList.add('hidden');
});

// Auto-hide notification
setTimeout(() => {
    const notif = document.getElementById('welcomeNotification');
    if (notif && !notif.classList.contains('hidden')) {
        notif.classList.add('hidden');
    }
}, 8000);


// =============================================
// CONTACT FORM
// =============================================
document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('contactName').value;
    const email = document.getElementById('contactEmail').value;
    const message = document.getElementById('contactMessage').value;

    appendTerminalOutput([
        '',
        '<span class="term-green term-bold">✉️  Message sent successfully!</span>',
        `<span class="term-gray">From: ${escapeHtml(name)} (${escapeHtml(email)})</span>`,
        `<span class="term-gray">Message: ${escapeHtml(message.substring(0, 50))}...</span>`,
        '<span class="term-gray">Thank you for reaching out! I\'ll get back to you soon.</span>',
        '',
    ]);

    // Reset form
    document.getElementById('contactForm').reset();

    // Show notification
    const notif = document.getElementById('welcomeNotification');
    notif.querySelector('.notification-content').innerHTML = `
        <i class="fas fa-check-circle" style="color: #4ec9b0;"></i>
        <span>Message sent! Thank you, ${escapeHtml(name)}! 🎉</span>
    `;
    notif.classList.remove('hidden');
    setTimeout(() => notif.classList.add('hidden'), 5000);
});


// =============================================
// TITLE BAR BUTTONS
// =============================================
document.querySelector('.titlebar-btn.close').addEventListener('click', () => {
    // Fun animation
    document.body.style.transition = 'opacity 0.5s, transform 0.5s';
    document.body.style.opacity = '0';
    document.body.style.transform = 'scale(0.95)';
    setTimeout(() => {
        document.body.style.opacity = '1';
        document.body.style.transform = 'scale(1)';
    }, 1000);
});


// =============================================
// INITIALIZE
// =============================================
function init() {
    renderFile('welcome');
    initTerminal();

    // Set tree children max-height for animation
    document.querySelectorAll('.tree-children:not(.collapsed)').forEach(el => {
        el.style.maxHeight = el.scrollHeight + 200 + 'px';
    });

    // Focus terminal on load
    setTimeout(() => {
        terminalInput.focus();
    }, 500);
}

init();
