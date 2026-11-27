
function showToast(message) {
  const toast = document.getElementById('toast');
  const toastMessage = document.getElementById('toastMessage');
  if (!toast || !toastMessage) return;

  toastMessage.textContent = message;
  toast.classList.remove('translate-y-24', 'opacity-0', 'pointer-events-none');
  toast.classList.add('translate-y-0', 'opacity-100');

  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => {
    toast.classList.remove('translate-y-0', 'opacity-100');
    toast.classList.add('translate-y-24', 'opacity-0', 'pointer-events-none');
  }, 3200);
}

// Copy Helper for Contact Details
function copyToClipboard(text, label) {
  if (!navigator.clipboard) {
    const temp = document.createElement('textarea');
    temp.value = text;
    document.body.appendChild(temp);
    temp.select();
    document.execCommand('copy');
    document.body.removeChild(temp);
    showToast(`${label} copied to clipboard!`);
    return;
  }

  navigator.clipboard.writeText(text).then(() => {
    showToast(`${label} copied to clipboard!`);
  }).catch(() => {
    showToast(`Could not copy ${label}`);
  });
}

// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const mobileMenuIcon = document.getElementById('mobileMenuIcon');

if (mobileMenuBtn && mobileMenu && mobileMenuIcon) {
  mobileMenuBtn.addEventListener('click', () => {
    const isHidden = mobileMenu.classList.contains('hidden');
    mobileMenu.classList.toggle('hidden', !isHidden);
    mobileMenuIcon.classList.toggle('fa-bars', !isHidden);
    mobileMenuIcon.classList.toggle('fa-xmark', isHidden);
  });

  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
      mobileMenuIcon.classList.add('fa-bars');
      mobileMenuIcon.classList.remove('fa-xmark');
    });
  });
}

// Local Photo Preview Handler
const photoUploadInput = document.getElementById('photoUploadInput');
const profileImagePreview = document.getElementById('profileImagePreview');
const defaultAvatarPlaceholder = document.getElementById('defaultAvatarPlaceholder');
const uploadBtnText = document.getElementById('uploadBtnText');

if (photoUploadInput && profileImagePreview) {
  photoUploadInput.addEventListener('change', (event) => {
    const file = event.target.files && event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      profileImagePreview.src = e.target.result;
      profileImagePreview.classList.remove('hidden');
      if (defaultAvatarPlaceholder) {
        defaultAvatarPlaceholder.classList.add('hidden');
      }
      if (uploadBtnText) {
        uploadBtnText.textContent = 'Change Photo';
      }
      showToast('Photo preview updated!');
    };
    reader.readAsDataURL(file);
  });
}

// Resume Modal Controls
function openResumeModal() {
  const modal = document.getElementById('resumeModal');
  if (!modal) return;
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  document.body.style.overflow = 'hidden';
}

function closeResumeModal() {
  const modal = document.getElementById('resumeModal');
  if (!modal) return;
  modal.classList.add('hidden');
  modal.classList.remove('flex');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeResumeModal();
  }
});

// Print / Save Resume as PDF
function printResume() {
  window.print();
}

// Download Resume as Plain Text (.txt)
function downloadResumeFile() {
  const resumeContent = [
    'ABHILASHA SAHU',
    'Full Stack & AI/ML Developer',
    'Email: abhilashasahu0412@gmail.com | Phone: +91 9114793609 | Location: Odisha, India',
    'GitHub: https://github.com/abhilasha0412 | LinkedIn: https://linkedin.com/in/abhilashasahu2003',
    '',
    'EDUCATION',
    '- Master of Computer Applications (MCA), Vellore Institute of Technology (VIT) (2025-2027) | CGPA: 8.05/10',
    '',
    'TECHNICAL SKILLS',
    '- Programming Languages: Python, Java',
    '- Backend Technologies: Django, Spring Boot, Core Java / JDBC / Servlet, Node.js, Express.js, FastAPI',
    '- Frontend Technologies: React, JavaScript, HTML, CSS',
    '- Databases & AI Tools: MySQL, MongoDB, SQLite, ChromaDB, Whisper, Groq LLM, Scikit-learn, NLP',
    '',
    'FEATURED PROJECTS',
    '1. AI Meeting Intelligence (https://tinyurl.com/3bp6dm44)',
    '   Tech: Python, FastAPI, React, Whisper, Groq LLM, RAG, ChromaDB',
    '   Full-stack AI meeting intelligence platform converting audio into searchable, timestamped transcripts with executive summaries, action items, sentiment insights, and a ChromaDB + Sentence Transformers RAG chatbot.',
    '',
    '2. AI Resume Screening & ATS Analyzer (https://tinyurl.com/kaw6bdwd)',
    '   Tech: Python, Streamlit, Scikit-learn, NLP, PyPDF2, ReportLab',
    '   AI-powered ATS scoring and role-matching web app with PDF parsing, skill extraction, keyword gap analysis, tailored improvement suggestions, and automated ReportLab PDF reports.',
    '',
    '3. SheSecure - Women Safety & Emergency Support Platform (https://shesecure-app.onrender.com)',
    '   Tech: Python, Django, HTML, CSS, JavaScript, SQLite',
    '   Full-stack safety web application featuring Emergency SOS, Safe Places Radar, Walk With Me journey tracking, Guardian Network, Fake Call Simulator, Evidence Vault, authentication, digital medical ID, and national emergency helpline access.',
    '',
    'ACHIEVEMENTS & CERTIFICATIONS',
    '- Solved 200+ DSA problems on LeetCode and GeeksforGeeks.',
    '- Secured a position among the Top 5 Teams in VIBEHACK Hackathon organized by the Data Science Club (Apr 2026).',
    '- Built and deployed 2+ full-stack web applications maintained with Git and GitHub.',
    '- Participated in Entrepreneurship Training Programme organized by Saraswati Degree Vidya Mandir, supported by Dept. of Science & Technology, Govt. of India (Feb 2025).'
  ].join('\n');

  const blob = new Blob([resumeContent], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'Abhilasha_Sahu_Resume.txt';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
  showToast('Resume downloaded!');
}

// Contact Form Submission Feedback
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');
const submitBtn = document.getElementById('submitBtn');

if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span>Sending...</span>';

    try {
      const response = await fetch('https://formspree.io/f/mrpqvznw', {
        method: 'POST',
        body: new FormData(contactForm),
        headers: { 'Accept': 'application/json' }
      });

      if (response.ok) {
        formStatus.textContent = 'Message sent! Thank you for reaching out.';
        formStatus.className = 'text-sm text-center text-emerald-400 mt-2';
        contactForm.reset();
      } else {
        formStatus.textContent = 'Oops! Something went wrong. Please try again.';
        formStatus.className = 'text-sm text-center text-rose-400 mt-2';
      }
    } catch (error) {
      formStatus.textContent = 'Network error. Please check your connection.';
      formStatus.className = 'text-sm text-center text-rose-400 mt-2';
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = '<span>Send Message</span><span>→</span>';
    }
  });
}

// Smooth Scroll Reveal Observer (defaults visible so nothing ever stays stuck at opacity: 0)
const revealElements = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.05 });

  revealElements.forEach((el) => revealObserver.observe(el));
} else {
  revealElements.forEach((el) => el.classList.add('visible'));
}