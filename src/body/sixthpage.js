import React from 'react';

export default function NewsletterSection() {
  const [email, setEmail] = React.useState('');
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [message, setMessage] = React.useState('');

  const styles = {
    container: {
      backgroundColor: '#1e3a4c',
      padding: '5rem 2rem',
      textAlign: 'center',
      minHeight: '400px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center'
    },
    heading: {
      fontSize: '3.5rem',
      fontWeight: 'bold',
      color: 'white',
      marginBottom: '0.5rem',
      lineHeight: '1.2'
    },
    subheading: {
      fontSize: '3.5rem',
      fontWeight: 'bold',
      color: 'white',
      marginBottom: '1.5rem',
      lineHeight: '1.2'
    },
    description: {
      fontSize: '1.125rem',
      color: '#d1d5db',
      marginBottom: '2.5rem',
      maxWidth: '600px'
    },
    formContainer: {
      display: 'flex',
      gap: '1rem',
      maxWidth: '500px',
      width: '100%',
      justifyContent: 'center'
    },
    input: {
      flex: '1',
      padding: '0.875rem 1.25rem',
      fontSize: '1rem',
      border: 'none',
      borderRadius: '4px',
      backgroundColor: '#2d5365',
      color: 'white',
      outline: 'none'
    },
    inputPlaceholder: {
      color: '#9ca3af'
    },
    button: {
      padding: '0.875rem 2rem',
      fontSize: '1rem',
      fontWeight: '600',
      backgroundColor: '#3b82f6',
      color: 'white',
      border: 'none',
      borderRadius: '4px',
      cursor: 'pointer',
      transition: 'background-color 0.2s'
    },
    buttonHover: {
      backgroundColor: '#2563eb'
    },
    buttonDisabled: {
      backgroundColor: '#6b7280',
      cursor: 'not-allowed'
    },
    disclaimer: {
      fontSize: '0.875rem',
      color: '#9ca3af',
      marginTop: '1rem'
    },
    successMessage: {
      fontSize: '1rem',
      color: '#10b981',
      marginTop: '1rem',
      fontWeight: '500'
    },
    errorMessage: {
      fontSize: '1rem',
      color: '#ef4444',
      marginTop: '1rem',
      fontWeight: '500'
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!email) {
      setMessage('Please enter your email address');
      return;
    }
    
    if (!emailRegex.test(email)) {
      setMessage('Please enter a valid email address');
      return;
    }

    setIsSubmitting(true);
    setMessage('');

    // Simulate API call
    setTimeout(() => {
      setMessage('Thank you for subscribing! Check your inbox for confirmation.');
      setEmail('');
      setIsSubmitting(false);
    }, 1000);
  };

  const handleInputChange = (e) => {
    setEmail(e.target.value);
    setMessage(''); // Clear message when user starts typing
  };

  return React.createElement('div', { style: styles.container },
    React.createElement('h2', { style: styles.heading }, 'Stay in the loop'),
    React.createElement('h2', { style: styles.subheading }, 'Get updates first'),
    React.createElement('p', { style: styles.description }, 
      'New campaigns, investor insights, and founder stories delivered to your inbox.'
    ),
    React.createElement('form', { 
      onSubmit: handleSubmit,
      style: styles.formContainer 
    },
      React.createElement('input', {
        type: 'email',
        placeholder: 'Enter your email',
        value: email,
        onChange: handleInputChange,
        disabled: isSubmitting,
        style: styles.input
      }),
      React.createElement('button', {
        type: 'submit',
        disabled: isSubmitting,
        style: {
          ...styles.button,
          ...(isSubmitting ? styles.buttonDisabled : {})
        }
      }, isSubmitting ? 'Subscribing...' : 'Subscribe')
    ),
    message && React.createElement('p', { 
      style: message.includes('Thank you') ? styles.successMessage : styles.errorMessage 
    }, message),
    React.createElement('p', { style: styles.disclaimer }, 
      'We respect your inbox. Unsubscribe anytime from our mailing list.'
    )
  );
}