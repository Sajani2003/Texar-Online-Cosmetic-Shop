document.addEventListener('DOMContentLoaded', () => {
    const shopNowBtn = document.querySelector('.shop-now-btn');
    shopNowBtn.addEventListener('click', () => {
        window.scrollTo({
            top: document.querySelector('#products').offsetTop,
            behavior: 'smooth'
        });
    });
});
// Pop-up alert when clicking "Buy Now"
document.querySelectorAll('.box a').forEach(button => {
    button.addEventListener('click', () => {
        alert('Thank you for shopping with us! Your item has been added to the cart.');
    });
});

// Smooth scroll to products section (Optional)
document.querySelector('#products-link').addEventListener('click', () => {
    document.querySelector('#products').scrollIntoView({
        behavior: 'smooth'
    });
});

document.getElementById('contact-form').addEventListener('submit', function(event) {
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (name === '' || email === '' || message === '') {
        alert('Please fill in all the required fields.');
        event.preventDefault();  // Stop the form submission
    } else {
        alert('Thank you for your message! We will get back to you soon.');
    }
});
