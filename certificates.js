// Certificates data
const certificates = [
    {
        id: 1,
        title: "IBM Z Datathon",
        issuer: "IBM",
        date: "2024",
        description: "Data analysis and problem-solving using IBM Z platform",
        image: "ibm datathon.jpg",
        fullImage: "ibm datathon.jpg" // You can use a higher resolution image here
    },
    {
        id: 2,
        title: "Gemini & Imagen AI",
        issuer: "Google Cloud",
        date: "2024",
        description: "Building AI applications with Gemini and Imagen models",
        image: "reaal world gemini.png",
        fullImage: "reaal world gemini.png"
    },
    {
        id: 3,
        title: "Back-End Development",
        issuer: "Node.js & Express",
        date: "2024",
        description: "Server-side development with Node.js and Express framework",
        image: "BACKEND.png",
        fullImage: "BACKEND.png"
    },
    {
        id: 4,
        title: "Prompt Design",
        issuer: "Vertex AI",
        date: "2024",
        description: "Advanced prompt engineering for AI models",
        image: "prompt.png",
        image: "prompt.png",
        fullImage: "prompt.png"
    },
    {
        id: 5,
        title: "Infosys Springboard",
        issuer: "Infosys",
        date: "2024",
        description: "python for Data science",
        image: "python.jpg",
        fullImage: "python.jpg"
    },
    {
        id: 6,
        title: "Guvi certification",
        issuer: "Guvi",
        date: "2025",
        description: "FigJam Essentials for Everyday Use",
        image: "Guvi.png",
        fullImage: "Guvi.png"
    }
     
];

let currentCertificateIndex = 0;
const modal = document.getElementById('certificateModal');

// Open certificate in modal
function openCertificate(id) {
    const index = certificates.findIndex(cert => cert.id === id);
    if (index !== -1) {
        currentCertificateIndex = index;
        updateModal();
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }
}

// Close modal
function closeCertificate() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Update modal content
function updateModal() {
    const cert = certificates[currentCertificateIndex];
    const modalImg = document.getElementById('fullCertificateImage');
    const title = document.getElementById('certTitle');
    const issuer = document.getElementById('certIssuer');
    const description = document.getElementById('certDescription');
    const date = document.getElementById('certDate');
    
    modalImg.src = cert.fullImage;
    modalImg.alt = cert.title;
    title.textContent = cert.title;
    issuer.textContent = `Issued by: ${cert.issuer}`;
    description.textContent = cert.description;
    date.textContent = `Date: ${cert.date}`;
}

// Navigate to previous certificate
function prevCertificate() {
    currentCertificateIndex = (currentCertificateIndex - 1 + certificates.length) % certificates.length;
    updateModal();
}

// Navigate to next certificate
function nextCertificate() {
    currentCertificateIndex = (currentCertificateIndex + 1) % certificates.length;
    updateModal();
}

// Download certificate
function downloadCertificate() {
    const cert = certificates[currentCertificateIndex];
    const link = document.createElement('a');
    link.href = cert.fullImage;
    link.download = `${cert.title.replace(/\s+/g, '_')}_Certificate.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// Share certificate (basic implementation)
function shareCertificate() {
    const cert = certificates[currentCertificateIndex];
    if (navigator.share) {
        navigator.share({
            title: cert.title,
            text: `Check out my ${cert.title} certificate!`,
            url: window.location.href + `?cert=${cert.id}`
        });
    } else {
        // Fallback: Copy to clipboard
        const shareText = `${cert.title} - ${cert.issuer} ${cert.date}\n${cert.description}`;
        navigator.clipboard.writeText(shareText).then(() => {
            alert('Certificate details copied to clipboard!');
        });
    }
}

// Close modal when clicking outside
modal.addEventListener('click', function(e) {
    if (e.target === modal) {
        closeCertificate();
    }
});

// Keyboard navigation
document.addEventListener('keydown', function(e) {
    if (modal.style.display === 'flex') {
        if (e.key === 'Escape') closeCertificate();
        if (e.key === 'ArrowLeft') prevCertificate();
        if (e.key === 'ArrowRight') nextCertificate();
    }
});

// Load certificate from URL parameter
document.addEventListener('DOMContentLoaded', function() {
    const urlParams = new URLSearchParams(window.location.search);
    const certId = urlParams.get('cert');
    if (certId) {
        openCertificate(parseInt(certId));
    }
});