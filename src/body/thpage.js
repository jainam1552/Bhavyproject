import React from 'react';
import step6Image from "../assets/images/image6.png";
import step7Image from "../assets/images/image7.png";
import step8Image from "../assets/images/image8.png";
import step3Image from "../assets/images/image3.png";


export default function WhatYouGetSection() {
  const styles = {
    container: {
      backgroundColor: '#f9fafb',
      padding: '5rem 2rem',
      textAlign: 'center'
    },
    label: {
      fontSize: '0.875rem',
      fontWeight: '600',
      color: '#6b7280',
      marginBottom: '1rem',
      textTransform: 'uppercase',
      letterSpacing: '0.05em'
    },
    heading: {
      fontSize: '3rem',
      fontWeight: '700',
      color: '#111827',
      marginBottom: '1rem'
    },
    description: {
      fontSize: '1.125rem',
      color: '#6b7280',
      marginBottom: '4rem'
    },
    cardsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: '2rem',
      maxWidth: '1400px',
      margin: '0 auto'
    },
    card: {
      backgroundColor: '#ffffff',
      borderRadius: '8px',
      overflow: 'hidden',
      boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
      textAlign: 'left',
      transition: 'transform 0.25s ease, box-shadow 0.25s ease',
      cursor: 'pointer'
    },
    imageContainer: {
      width: '100%',
      height: '200px',
      backgroundColor: '#e5e7eb',
      overflow: 'hidden',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#9ca3af',
      fontSize: '0.875rem'
    },
    cardContent: {
      padding: '1.5rem'
    },
    cardLabel: {
      fontSize: '0.875rem',
      fontWeight: '600',
      color: '#6b7280',
      marginBottom: '0.5rem'
    },
    cardTitle: {
      fontSize: '1.5rem',
      fontWeight: '700',
      color: '#111827',
      marginBottom: '0.75rem',
      lineHeight: '1.3'
    },
    cardDescription: {
      fontSize: '1rem',
      color: '#6b7280',
      marginBottom: '1rem',
      lineHeight: '1.5'
    },
    arrowLink: {
      display: 'inline-flex',
      alignItems: 'center',
      fontSize: '1rem',
      fontWeight: '600',
      color: '#111827',
      textDecoration: 'none'
    }
  };

  const cards = [
    {
      label: 'Build',
      title: 'Create your startup profile',
      description: 'Tell your story and show your vision',
      image: step6Image
    },
    {
      label: 'Raise',
      title: 'Launch fundraising campaigns',
      description: 'Set targets and track progress daily',
      image: step7Image
    },
    {
      label: 'Connect',
      title: 'Meet investors ready to invest',
      description: 'Access a network of serious capital',
      image:step3Image
    },
    {
      label: 'Trust',
      title: 'Secure and transparent transactions',
      description: 'Every deal protected and verified',
      image: step8Image
    }
  ];

  return React.createElement(
    'div',
    { style: styles.container },

    React.createElement('p', { style: styles.label }, 'Tools'),
    React.createElement('h2', { style: styles.heading }, 'What you get'),
    React.createElement(
      'p',
      { style: styles.description },
      'Everything needed to launch and grow'
    ),

    React.createElement(
      'div',
      { style: styles.cardsGrid },

      ...cards.map((card, index) =>
        React.createElement(
          'div',
          {
            key: index,
            style: styles.card,
            onMouseEnter: (e) => {
              e.currentTarget.style.transform = 'translateY(-6px)';
              e.currentTarget.style.boxShadow = '0 12px 30px rgba(0,0,0,0.15)';
            },
            onMouseLeave: (e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.1)';
            }
          },

          // IMAGE
          React.createElement(
            'div',
            { style: styles.imageContainer },
            card.image
              ? React.createElement('img', {
                  src: card.image,
                  alt: card.title,
                  style: {
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover'
                  }
                })
              : React.createElement('span', null, 'Add your image here')
          ),

          // CONTENT
          React.createElement(
            'div',
            { style: styles.cardContent },
            React.createElement('p', { style: styles.cardLabel }, card.label),
            React.createElement('h3', { style: styles.cardTitle }, card.title),
            React.createElement(
              'p',
              { style: styles.cardDescription },
              card.description
            ),
            React.createElement(
              'span',
              { style: styles.arrowLink },
              'Arrow ',
              React.createElement(
                'svg',
                {
                  width: '16',
                  height: '16',
                  fill: 'none',
                  stroke: 'currentColor',
                  viewBox: '0 0 24 24',
                  strokeWidth: '2',
                  style: { marginLeft: '6px' }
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
      )
    )
  );
}
