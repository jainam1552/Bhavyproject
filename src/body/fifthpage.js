import React from 'react';

export default function ContactPage() {
  const styles = {
    container: {
      minHeight: '100vh',
      backgroundColor: '#f9fafb',
      display: 'flex'
    },
    contactSection: {
      width: '50%',
      padding: '4rem',
      backgroundColor: 'white'
    },
    contentWrapper: {
      maxWidth: '600px'
    },
    label: {
      fontSize: '0.875rem',
      fontWeight: '500',
      color: '#6b7280',
      marginBottom: '0.75rem'
    },
    heading: {
      fontSize: '3rem',
      fontWeight: 'bold',
      color: '#111827',
      marginBottom: '1.5rem'
    },
    description: {
      color: '#6b7280',
      fontSize: '1.125rem',
      marginBottom: '3rem'
    },
    contactItem: {
      marginBottom: '2.5rem'
    },
    iconRow: {
      display: 'flex',
      alignItems: 'flex-start',
      marginBottom: '0.75rem'
    },
    icon: {
      width: '24px',
      height: '24px',
      marginRight: '0.75rem',
      marginTop: '0.25rem'
    },
    sectionTitle: {
      fontSize: '1.25rem',
      fontWeight: '600',
      color: '#111827',
      marginBottom: '0.5rem'
    },
    text: {
      color: '#6b7280',
      marginBottom: '0.5rem',
      marginLeft: '2.25rem'
    },
    link: {
      color: '#111827',
      textDecoration: 'underline',
      marginLeft: '2.25rem',
      cursor: 'pointer'
    },
    directionsLink: {
      color: '#111827',
      marginLeft: '2.25rem',
      display: 'inline-flex',
      alignItems: 'center',
      cursor: 'pointer',
      textDecoration: 'none'
    },
    mapSection: {
      width: '50%',
      backgroundColor: '#d1d5db',
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  };

  const MailIcon = () => (
    React.createElement('svg', {
      style: styles.icon,
      fill: 'none',
      stroke: '#111827',
      viewBox: '0 0 24 24',
      strokeWidth: 2
    },
      React.createElement('rect', {
        x: 2,
        y: 4,
        width: 20,
        height: 16,
        rx: 2
      }),
      React.createElement('path', {
        d: 'M22 7l-10 7L2 7'
      })
    )
  );

  const PhoneIcon = () => (
    React.createElement('svg', {
      style: styles.icon,
      fill: 'none',
      stroke: '#111827',
      viewBox: '0 0 24 24',
      strokeWidth: 2
    },
      React.createElement('path', {
        d: 'M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z'
      })
    )
  );

  const MapPinIcon = ({ large }) => (
    React.createElement('svg', {
      style: large ? { width: '96px', height: '96px' } : styles.icon,
      fill: 'none',
      stroke: large ? '#9ca3af' : '#111827',
      viewBox: '0 0 24 24',
      strokeWidth: large ? 1.5 : 2
    },
      React.createElement('path', {
        d: 'M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z'
      }),
      React.createElement('circle', {
        cx: 12,
        cy: 10,
        r: 3
      })
    )
  );

  return React.createElement('div', { style: styles.container },
    // Contact Section
    React.createElement('div', { style: styles.contactSection },
      React.createElement('div', { style: styles.contentWrapper },
        // Header
        React.createElement('div', { style: { marginBottom: '3rem' } },
          React.createElement('p', { style: styles.label }, 'Reach'),
          React.createElement('h1', { style: styles.heading }, 'Get in touch'),
          React.createElement('p', { style: styles.description }, 
            'Have questions about launching your campaign or investing? We are here to help.'
          )
        ),

        // Email Section
        React.createElement('div', { style: styles.contactItem },
          React.createElement('div', { style: styles.iconRow },
            React.createElement(MailIcon),
            React.createElement('h3', { style: styles.sectionTitle }, 'Email')
          ),
          React.createElement('p', { style: styles.text }, 'Send us a message'),
          React.createElement('a', { 
            href: 'mailto:hello@fundlaunch.com',
            style: styles.link
          }, 'hello@fundlaunch.com')
        ),

        // Phone Section
        React.createElement('div', { style: styles.contactItem },
          React.createElement('div', { style: styles.iconRow },
            React.createElement(PhoneIcon),
            React.createElement('h3', { style: styles.sectionTitle }, 'Phone')
          ),
          React.createElement('p', { style: styles.text }, 'Call our team'),
          React.createElement('a', { 
            href: 'tel:+14155550100',
            style: styles.link
          }, '+1 (415) 555-0100')
        ),

        // Office Section
        React.createElement('div', null,
          React.createElement('div', { style: styles.iconRow },
            React.createElement(MapPinIcon, { large: false }),
            React.createElement('h3', { style: styles.sectionTitle }, 'Office')
          ),
          React.createElement('p', { 
            style: { ...styles.text, marginBottom: '0.25rem', color: '#111827' } 
          }, '123 Market Street, San Francisco CA 94103'),
          React.createElement('p', { 
            style: { ...styles.text, marginBottom: '0.75rem', color: '#111827' } 
          }, 'US'),
          React.createElement('a', { 
            href: '#',
            style: styles.directionsLink
          }, 
            'Get directions',
            React.createElement('svg', {
              style: { width: '16px', height: '16px', marginLeft: '0.25rem' },
              fill: 'none',
              stroke: 'currentColor',
              viewBox: '0 0 24 24',
              strokeWidth: 2
            },
              React.createElement('path', {
                strokeLinecap: 'round',
                strokeLinejoin: 'round',
                d: 'M9 5l7 7-7 7'
              })
            )
          )
        )
      )
    ),

    // Map Section
    React.createElement('div', { style: styles.mapSection },
      React.createElement(MapPinIcon, { large: true })
    )
  );
}