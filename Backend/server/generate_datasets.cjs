const fs = require('fs');
const path = require('path');

const datasetsDir = path.join(__dirname, '../datasets');
if (!fs.existsSync(datasetsDir)) {
    fs.mkdirSync(datasetsDir, { recursive: true });
}

function getRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function getRandomElements(arr, num) {
    const shuffled = [...arr].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, num);
}

function generateStudentDataset(numRecords = 1500) {
    const degrees = ['BSc Computer Science', 'BSc Software Engineering', 'BSc Data Science', 'BSc Information Systems', 'BSc Cyber Security'];
    
    const techSkills = {
        'Software Engineer': ['Java', 'Python', 'C++', 'Node.js', 'React', 'JavaScript', 'Spring Boot', 'SQL', 'Git', 'Docker'],
        'Data Scientist': ['Python', 'R', 'SQL', 'Machine Learning', 'Deep Learning', 'Tableau', 'Pandas', 'TensorFlow', 'Statistics'],
        'Data Analyst': ['SQL', 'Excel', 'Tableau', 'PowerBI', 'Python', 'Statistics', 'Data Visualization'],
        'Product Manager': ['Agile', 'Jira', 'Scrum', 'Analytics', 'Strategy', 'UI/UX', 'Product Roadmap', 'SQL'],
        'Security Analyst': ['Linux', 'Network Security', 'Firewalls', 'Ethical Hacking', 'Cryptography', 'Penetration Testing', 'SIEM'],
        'DevOps Engineer': ['Docker', 'Kubernetes', 'AWS', 'Linux', 'CI/CD', 'Jenkins', 'Terraform', 'Bash'],
        'Frontend Developer': ['HTML', 'CSS', 'JavaScript', 'React', 'Angular', 'Vue.js', 'TypeScript', 'UI/UX'],
        'Backend Developer': ['Node.js', 'Python', 'Java', 'SQL', 'MongoDB', 'REST APIs', 'Microservices', 'AWS']
    };
    
    const softSkillsList = ['Communication', 'Leadership', 'Teamwork', 'Problem Solving', 'Critical Thinking', 'Time Management', 'Creativity', 'Attention to Detail', 'Analytical Thinking', 'Storytelling'];
    const certificationsList = ['AWS Certified', 'Google Cloud Professional', 'Scrum Master', 'CISSP', 'CompTIA Security+', 'IBM Data Science', 'Oracle Certified Associate', 'Microsoft Power BI', 'None'];
    
    const allSkills = Object.values(techSkills).flat();
    
    let csvContent = "StudentID,Degree,GPA,HardSkills,SoftSkills,Certifications,PlacedJobRole,StartingSalary\n";
    
    const jobRoles = Object.keys(techSkills);
    
    const baseSalary = {
        'Software Engineer': 60000, 'Data Scientist': 75000, 'Data Analyst': 55000, 
        'Product Manager': 70000, 'Security Analyst': 65000, 'DevOps Engineer': 72000,
        'Frontend Developer': 55000, 'Backend Developer': 65000
    };
    
    for (let i = 1; i <= numRecords; i++) {
        const studentId = `STU${String(i).padStart(4, '0')}`;
        const degree = degrees[getRandomInt(0, degrees.length - 1)];
        const gpa = (Math.random() * (4.0 - 2.5) + 2.5).toFixed(2);
        
        const jobRole = jobRoles[getRandomInt(0, jobRoles.length - 1)];
        
        let hardSkills = getRandomElements(techSkills[jobRole], getRandomInt(3, 6));
        const noiseSkills = getRandomElements(allSkills, getRandomInt(0, 2));
        hardSkills = [...new Set([...hardSkills, ...noiseSkills])];
        
        const softSkills = getRandomElements(softSkillsList, getRandomInt(2, 4));
        const certification = certificationsList[getRandomInt(0, certificationsList.length - 1)];
        
        const startingSalary = baseSalary[jobRole] + Math.floor((gpa - 2.5) * 15000) + getRandomInt(-5000, 5000);
        
        // Escape quotes
        const hsStr = `"${hardSkills.join(', ')}"`;
        const ssStr = `"${softSkills.join(', ')}"`;
        
        csvContent += `${studentId},${degree},${gpa},${hsStr},${ssStr},${certification},${jobRole},${startingSalary}\n`;
    }
    
    fs.writeFileSync(path.join(datasetsDir, 'student_career_dataset_sample.csv'), csvContent);
    console.log(`Generated ${numRecords} rows for student_career_dataset_sample.csv`);
}

function generateIndustryDataset(numRecords = 500) {
    const companies = ['TechCorp', 'InnovateX', 'GlobalSystems', 'NextGen Solutions', 'DataMinds', 'CloudNet', 'CyberShield', 'FinTech Labs', 'HealthTech AI', 'EduSmart', 'Alpha Systems', 'Beta Solutions', 'Gamma IT'];
    const jobRoles = ['Data Scientist', 'Full Stack Developer', 'Software Engineer', 'Product Manager', 'Machine Learning Engineer', 'Security Analyst', 'DevOps Engineer', 'Frontend Developer', 'Backend Developer', 'Data Analyst', 'Cloud Architect', 'UI/UX Designer'];
    
    const baseHardSkills = {
        'Data Scientist': ['Python', 'SQL', 'Machine Learning', 'Deep Learning', 'Statistics', 'R', 'Tableau', 'NLP'],
        'Full Stack Developer': ['React', 'Node.js', 'MongoDB', 'Express', 'TypeScript', 'Docker', 'AWS'],
        'Software Engineer': ['Java', 'Python', 'C++', 'SQL', 'Git', 'Spring Boot', 'Data Structures'],
        'Product Manager': ['Agile', 'Jira', 'Product Strategy', 'UI/UX', 'Data Analytics', 'Scrum'],
        'Machine Learning Engineer': ['Python', 'TensorFlow', 'PyTorch', 'Cloud Computing', 'MLops', 'Keras'],
        'Security Analyst': ['Network Security', 'Penetration Testing', 'Linux', 'Firewalls', 'SIEM', 'Cryptography'],
        'DevOps Engineer': ['Docker', 'Kubernetes', 'AWS', 'Azure', 'CI/CD', 'Linux', 'Terraform'],
        'Frontend Developer': ['HTML', 'CSS', 'JavaScript', 'React', 'Angular', 'Vue.js', 'Tailwind CSS'],
        'Backend Developer': ['Java', 'Python', 'Node.js', 'SQL', 'REST APIs', 'Microservices', 'GraphQL'],
        'Data Analyst': ['SQL', 'Excel', 'Tableau', 'PowerBI', 'Python', 'Data Cleansing'],
        'Cloud Architect': ['AWS', 'Azure', 'GCP', 'Networking', 'Cloud Security', 'Terraform'],
        'UI/UX Designer': ['Figma', 'Adobe XD', 'Wireframing', 'Prototyping', 'User Research', 'CSS']
    };

    const baseSoftSkills = ['Analytical Thinking', 'Communication', 'Problem Solving', 'Teamwork', 'Leadership', 'Negotiation', 'Critical Thinking', 'Attention to Detail', 'Creativity', 'Collaboration', 'Storytelling', 'Empathy'];
    const certificationsList = ['AWS Certified', 'Google Cloud Professional', 'Scrum Master', 'CISSP', 'CompTIA Security+', 'IBM Data Science', 'Oracle Certified Associate', 'Microsoft Power BI', 'None'];
    
    let csvContent = "Company,JobRole,RequiredHardSkills,RequiredSoftSkills,MinimumGPA,PreferredCertifications\n";
    
    for (let i = 0; i < numRecords; i++) {
        const company = companies[getRandomInt(0, companies.length - 1)];
        const role = jobRoles[getRandomInt(0, jobRoles.length - 1)];
        
        // Randomize required skills slightly per company
        const hardSkills = getRandomElements(baseHardSkills[role], getRandomInt(3, 5));
        const softSkills = getRandomElements(baseSoftSkills, getRandomInt(2, 4));
        
        const minGpa = (Math.random() * (3.5 - 2.5) + 2.5).toFixed(2);
        const cert = certificationsList[getRandomInt(0, certificationsList.length - 1)];
        
        const hsStr = `"${hardSkills.join(', ')}"`;
        const ssStr = `"${softSkills.join(', ')}"`;
        
        csvContent += `${company},${role},${hsStr},${ssStr},${minGpa},${cert}\n`;
    }
    
    fs.writeFileSync(path.join(datasetsDir, 'industry_skills_dataset_sample.csv'), csvContent);
    console.log(`Generated ${numRecords} rows for industry_skills_dataset_sample.csv`);
}

generateStudentDataset(1500);
generateIndustryDataset(800);
