// Particle Background Animation
class ParticleBackground {
    constructor() {
        this.canvas = document.getElementById('particleCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.animationId = null;
        
        this.init();
        this.animate();
        
        window.addEventListener('resize', () => {
            this.resizeCanvas();
            this.init();
        });
    }
    
    resizeCanvas() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }
    
    init() {
        this.resizeCanvas();
        this.particles = [];
        const particleCount = Math.min(100, (this.canvas.width * this.canvas.height) / 15000);
        
        for (let i = 0; i < particleCount; i++) {
            this.particles.push(new Particle(this.canvas));
        }
    }
    
    connectParticles() {
        for (let i = 0; i < this.particles.length; i++) {
            for (let j = i + 1; j < this.particles.length; j++) {
                const dx = this.particles[i].x - this.particles[j].x;
                const dy = this.particles[i].y - this.particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 150) {
                    const opacity = (1 - distance / 150) * 0.15;
                    this.ctx.beginPath();
                    this.ctx.strokeStyle = `rgba(0, 255, 255, ${opacity})`;
                    this.ctx.lineWidth = 0.5;
                    this.ctx.moveTo(this.particles[i].x, this.particles[i].y);
                    this.ctx.lineTo(this.particles[j].x, this.particles[j].y);
                    this.ctx.stroke();
                }
            }
        }
    }
    
    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.particles.forEach(particle => {
            particle.update();
            particle.draw(this.ctx);
        });
        
        this.connectParticles();
        this.animationId = requestAnimationFrame(() => this.animate());
    }
}

class Particle {
    constructor(canvas) {
        this.canvas = canvas;
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = (Math.random() - 0.5) * 0.5;
        this.speedY = (Math.random() - 0.5) * 0.5;
        this.opacity = Math.random() * 0.5 + 0.2;
        this.color = Math.random() > 0.5 ? '0, 255, 255' : '255, 0, 255';
    }
    
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        
        if (this.x > this.canvas.width) this.x = 0;
        if (this.x < 0) this.x = this.canvas.width;
        if (this.y > this.canvas.height) this.y = 0;
        if (this.y < 0) this.y = this.canvas.height;
    }
    
    draw(ctx) {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${this.color}, ${this.opacity})`;
        ctx.fill();
    }
}

// Initialize particle background
const particleBg = new ParticleBackground();

// Set current year in footer
$('#currentYear').text(new Date().getFullYear());

// Form Validation using jQuery
$(document).ready(function() {
    // Validation functions
    function validateFullName(name) {
        if (!name.trim()) {
            return 'Full name is required';
        }
        if (name.length < 2) {
            return 'Name must be at least 2 characters';
        }
        return '';
    }
    
    function validateEmail(email) {
        if (!email.trim()) {
            return 'Email is required';
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return 'Please enter a valid email';
        }
        return '';
    }
    
    function validatePhone(phone) {
        if (!phone.trim()) {
            return 'Phone number is required';
        }
        const phoneRegex = /^[\d\s\-+()]{10,}$/;
        if (!phoneRegex.test(phone)) {
            return 'Please enter a valid phone number';
        }
        return '';
    }
    
    function validateDateOfBirth(date) {
        if (!date) {
            return 'Date of birth is required';
        }
        return '';
    }
    
    function validateAddress(address) {
        if (!address.trim()) {
            return 'Address is required';
        }
        return '';
    }
    
    function validateOccupation(occupation) {
        if (!occupation.trim()) {
            return 'Occupation is required';
        }
        return '';
    }
    
    // Show error message
    function showError(fieldId, message) {
        $(`#${fieldId}Error`).text(message).fadeIn();
        $(`#${fieldId}`).addClass('error');
    }
    
    // Clear error message
    function clearError(fieldId) {
        $(`#${fieldId}Error`).text('').hide();
        $(`#${fieldId}`).removeClass('error');
    }
    
    // Real-time validation on input
    $('#fullName').on('input', function() {
        const error = validateFullName($(this).val());
        if (error) {
            showError('fullName', error);
        } else {
            clearError('fullName');
        }
    });
    
    $('#email').on('input', function() {
        const error = validateEmail($(this).val());
        if (error) {
            showError('email', error);
        } else {
            clearError('email');
        }
    });
    
    $('#phone').on('input', function() {
        const error = validatePhone($(this).val());
        if (error) {
            showError('phone', error);
        } else {
            clearError('phone');
        }
    });
    
    $('#dateOfBirth').on('change', function() {
        const error = validateDateOfBirth($(this).val());
        if (error) {
            showError('dateOfBirth', error);
        } else {
            clearError('dateOfBirth');
        }
    });
    
    $('#address').on('input', function() {
        const error = validateAddress($(this).val());
        if (error) {
            showError('address', error);
        } else {
            clearError('address');
        }
    });
    
    $('#occupation').on('input', function() {
        const error = validateOccupation($(this).val());
        if (error) {
            showError('occupation', error);
        } else {
            clearError('occupation');
        }
    });
    
    // Form submission
    $('#registrationForm').on('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const formData = {
            fullName: $('#fullName').val(),
            email: $('#email').val(),
            phone: $('#phone').val(),
            dateOfBirth: $('#dateOfBirth').val(),
            address: $('#address').val(),
            occupation: $('#occupation').val()
        };
        
        // Validate all fields
        let isValid = true;
        const errors = {
            fullName: validateFullName(formData.fullName),
            email: validateEmail(formData.email),
            phone: validatePhone(formData.phone),
            dateOfBirth: validateDateOfBirth(formData.dateOfBirth),
            address: validateAddress(formData.address),
            occupation: validateOccupation(formData.occupation)
        };
        
        // Display errors
        Object.keys(errors).forEach(field => {
            if (errors[field]) {
                showError(field, errors[field]);
                isValid = false;
            } else {
                clearError(field);
            }
        });
        
        // If valid, submit to PHP
        if (isValid) {
            // Add animation
            $('#formContainer').css({
                'opacity': '0',
                'transform': 'scale(0.95)'
            });
            
            // Submit form via AJAX
            $.ajax({
                url: 'process.php',
                type: 'POST',
                data: formData,
                dataType: 'json',
                success: function(response) {
                    if (response.success) {
                        // Show success page
                        setTimeout(function() {
                            displaySuccessPage(formData);
                        }, 500);
                    } else {
                        alert('Error: ' + response.message);
                        $('#formContainer').css({
                            'opacity': '1',
                            'transform': 'scale(1)'
                        });
                    }
                },
                error: function() {
                    alert('An error occurred. Please try again.');
                    $('#formContainer').css({
                        'opacity': '1',
                        'transform': 'scale(1)'
                    });
                }
            });
        }
    });
    
    // Reset button
    $('#resetBtn').on('click', function() {
        $('#registrationForm')[0].reset();
        $('.error-message').text('').hide();
        $('.form-input').removeClass('error');
    });
    
    // Display success page
    function displaySuccessPage(data) {
        $('#formContainer').hide();
        
        // Format date
        const dateObj = new Date(data.dateOfBirth);
        const formattedDate = dateObj.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
        
        // Create submitted data HTML
        const submittedHTML = `
            <div class="info-item">
                <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                    <circle cx="12" cy="7" r="4"></circle>
                </svg>
                <div class="info-content">
                    <p class="info-label">Full Name</p>
                    <p class="info-value">${data.fullName}</p>
                </div>
            </div>
            <div class="info-item">
                <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                    <polyline points="22,6 12,13 2,6"></polyline>
                </svg>
                <div class="info-content">
                    <p class="info-label">Email</p>
                    <p class="info-value">${data.email}</p>
                </div>
            </div>
            <div class="info-item">
                <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
                <div class="info-content">
                    <p class="info-label">Phone</p>
                    <p class="info-value">${data.phone}</p>
                </div>
            </div>
            <div class="info-item">
                <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                    <line x1="16" y1="2" x2="16" y2="6"></line>
                    <line x1="8" y1="2" x2="8" y2="6"></line>
                    <line x1="3" y1="10" x2="21" y2="10"></line>
                </svg>
                <div class="info-content">
                    <p class="info-label">Date of Birth</p>
                    <p class="info-value">${formattedDate}</p>
                </div>
            </div>
            <div class="info-item">
                <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                    <circle cx="12" cy="10" r="3"></circle>
                </svg>
                <div class="info-content">
                    <p class="info-label">Address</p>
                    <p class="info-value">${data.address}</p>
                </div>
            </div>
            <div class="info-item">
                <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
                    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
                </svg>
                <div class="info-content">
                    <p class="info-label">Occupation</p>
                    <p class="info-value">${data.occupation}</p>
                </div>
            </div>
        `;
        
        $('#submittedData').html(submittedHTML);
        $('#successContainer').fadeIn(600);
    }
    
    // New application button
    $('#newApplicationBtn').on('click', function() {
        $('#successContainer').fadeOut(400, function() {
            $('#registrationForm')[0].reset();
            $('.error-message').text('').hide();
            $('.form-input').removeClass('error');
            $('#formContainer').css({
                'opacity': '1',
                'transform': 'scale(1)'
            }).show();
        });
    });
});
