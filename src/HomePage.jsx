import React from 'react';

function HomePage({ onNavigateToChat }) {
  const handleStartCare = () => {
    console.log('Start Care button clicked - navigating to chat');
    if (onNavigateToChat && typeof onNavigateToChat === 'function') {
      onNavigateToChat();
    } else {
      console.error('Navigation function not available');
    }
  };

  return (
    <>
      <nav className="modern-navbar">
        <div className="logo-brand">WellNest</div>
        <ul className="nav-menu">
          <li><a href="#services">Services</a></li>
          <li><a href="#treatment">Treatment</a></li>
          <li><a href="#blog">Blog</a></li>
          <li><a href="#about">About us</a></li>
        </ul>
        <button className="contact-btn" onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}>Contact us</button>
      </nav>
      
      <main className="hero-section">
        <div className="hero-content">
          <div className="video-section">
            <div className="video-frame">
              <video 
                autoPlay 
                muted 
                loop 
                playsInline
                className="video-animation"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  borderRadius: '20px'
                }}
              >
                <source src="/video.mp4" type="video/mp4" />
                <div 
                  style={{
                    width: '100%',
                    height: '100%',
                    background: 'linear-gradient(135deg, rgba(255, 216, 77, 0.1), rgba(255, 193, 7, 0.2))',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: '20px',
                    color: '#374151',
                    fontSize: '18px',
                    fontWeight: '500'
                  }}
                >
                  <div 
                    className="rotating-hand"
                    style={{
                      fontSize: '48px',
                      marginBottom: '15px',
                      animation: 'wave 2s ease-in-out infinite, gentle-rotate 4s linear infinite',
                      transformOrigin: '50% 50%',
                      transition: 'all 0.3s ease'
                    }}
                  >
                    👋
                  </div>
                  <div>Video not supported</div>
                </div>
              </video>
            </div>
          </div>          <div className="main-text">
            <h1>Building  a  nest <br />of  hope  and  healing</h1>
            <div className="ready-help">
              <span className="ready-icon">✓</span>
              <span>Ready to help</span>
            </div>
          </div>
        </div>
        
        <div className="bottom-section">
          <div className="floating-elements-grid">
            <div className="floating-elements">
              <div className="team-avatars">
                <div className="avatar avatar-1" title="Dr. Sarah Johnson"></div>
                <div className="avatar avatar-2" title="Dr. Michael Chen"></div>
                <div className="avatar avatar-3" title="Dr. Emily Rodriguez"></div>
                <div className="avatar avatar-4" title="Dr. James Wilson"></div>
                <div className="avatar avatar-5" title="Dr. Lisa Thompson"></div>
              </div>
              
              <div className="welcome-card">
                <p>Welcome to mentalmind, your gateway to improved mental health. We're here to help you sculpt a stronger, more resilient mind.</p>
              </div>
              
              {/* Simple working button */}
              <button 
                onClick={handleStartCare}
                style={{
                  background: 'linear-gradient(135deg, #FFD84D, #FFC107)',
                  color: '#374151',
                  border: 'none',
                  padding: '15px 30px',
                  borderRadius: '50px',
                  fontWeight: '600',
                  fontSize: '16px',
                  cursor: 'pointer',
                  marginTop: '30px',
                  boxShadow: '0 6px 20px rgba(255, 216, 77, 0.3)',
                  transition: 'all 0.3s ease',
                  zIndex: 1000,
                  position: 'relative'
                }}
                onMouseOver={(e) => {
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.boxShadow = '0 8px 25px rgba(255, 216, 77, 0.4)';
                }}
                onMouseOut={(e) => {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = '0 6px 20px rgba(255, 216, 77, 0.3)';
                }}
              >
                Start Care →
              </button>
            </div>
          </div>
        </div>
        
        {/* Services Section */}
        <section id="services" className="services-section">
          <div className="services-container">
            <div className="section-header">
              <h2>Our Digital Mental Health Solutions</h2>
              <p>Comprehensive psychological support system designed specifically for higher education students</p>
            </div>
            
            <div className="services-grid">
              {/* Service 1: AI-Guided Support */}
              <div className="service-card">
                <div className="service-icon">🤖</div>
                <h3>AI-Guided First-Aid Support</h3>
                <p>Interactive chat system offering immediate coping strategies and professional referrals when needed. Available 24/7 for instant mental health support.</p>
                <div className="service-features">
                  <span>✓ Instant Response</span>
                  <span>✓ Evidence-Based Strategies</span>
                  <span>✓ Crisis Detection</span>
                </div>
              </div>

              {/* Service 2: Confidential Booking */}
              <div className="service-card">
                <div className="service-icon">📅</div>
                <h3>Confidential Booking System</h3>
                <p>Secure, anonymous appointment scheduling with on-campus counselors and mental health professionals. Complete privacy guaranteed.</p>
                <div className="service-features">
                  <span>✓ Anonymous Booking</span>
                  <span>✓ Campus Integration</span>
                  <span>✓ Flexible Scheduling</span>
                </div>
              </div>

              {/* Service 3: Resource Hub */}
              <div className="service-card">
                <div className="service-icon">📚</div>
                <h3>Psychoeducational Resources</h3>
                <p>Comprehensive library of mental wellness guides, relaxation audio, and educational videos available in regional languages.</p>
                <div className="service-features">
                  <span>✓ Regional Languages</span>
                  <span>✓ Audio & Video Content</span>
                  <span>✓ Self-Help Tools</span>
                </div>
              </div>

              {/* Service 4: Peer Support */}
              <div className="service-card">
                <div className="service-icon">👥</div>
                <h3>Peer Support Platform</h3>
                <p>Moderated peer-to-peer support forums with trained student volunteers, fostering community and shared healing experiences.</p>
                <div className="service-features">
                  <span>✓ Trained Moderators</span>
                  <span>✓ Safe Environment</span>
                  <span>✓ Shared Experiences</span>
                </div>
              </div>

              {/* Service 5: Analytics Dashboard */}
              <div className="service-card">
                <div className="service-icon">📊</div>
                <h3>Admin Analytics Dashboard</h3>
                <p>Real-time, anonymous data analytics helping institutions recognize mental health trends and plan effective interventions.</p>
                <div className="service-features">
                  <span>✓ Trend Analysis</span>
                  <span>✓ Anonymous Data</span>
                  <span>✓ Policy Insights</span>
                </div>
              </div>

              {/* Service 6: Early Detection */}
              <div className="service-card">
                <div className="service-icon">🎯</div>
                <h3>Early Detection Tools</h3>
                <p>Preventive mental health screening using standardized tools (PHQ-9, GAD-7, GHQ) for early intervention and support.</p>
                <div className="service-features">
                  <span>✓ Standardized Screening</span>
                  <span>✓ Early Intervention</span>
                  <span>✓ Preventive Care</span>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        {/* About Us Section */}
        <section id="about" className="about-section">
          <div className="about-container">
            <div className="section-header">
              <h2>About WellNest</h2>
              <p>Digital Mental Health Support for Higher Education Students</p>
            </div>
            
            <div className="about-content">
              <div className="about-main">
                <div className="about-description">
                  <p>
                    WellNest is a comprehensive Digital Mental Health and Psychological Support System 
                    designed specifically for students in higher education. We provide accessible, 
                    stigma-free mental health support through AI-powered assistance, confidential 
                    counseling, and peer support platforms.
                  </p>
                </div>

                <div className="mission-vision">
                  <div className="mission">
                    <h3>🎯 Our Mission</h3>
                    <p>
                      To create accessible, culturally-sensitive mental health support that empowers 
                      students to seek help without fear of judgment.
                    </p>
                  </div>
                  
                  <div className="vision">
                    <h3>🌟 Our Vision</h3>
                    <p>
                      To become the leading digital mental health platform in Indian higher education, 
                      fostering mentally resilient students.
                    </p>
                  </div>
                </div>
              </div>

              <div className="about-stats">
                <h3>Key Features</h3>
                <div className="stats-grid">
                  <div className="stat-item">
                    <div className="stat-number">24/7</div>
                    <div className="stat-label">AI Support</div>
                  </div>
                  <div className="stat-item">
                    <div className="stat-number">100%</div>
                    <div className="stat-label">Confidential</div>
                  </div>
                  <div className="stat-item">
                    <div className="stat-number">5+</div>
                    <div className="stat-label">Languages</div>
                  </div>
                  <div className="stat-item">
                    <div className="stat-number">∞</div>
                    <div className="stat-label">Students</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="why-choose">
              <h3>Why Choose WellNest?</h3>
              <div className="reasons-grid">
                <div className="reason-card">
                  <span className="reason-icon">🇮🇳</span>
                  <h4>India-Specific</h4>
                  <p>Tailored for Indian cultural context and educational system</p>
                </div>
                <div className="reason-card">
                  <span className="reason-icon">�</span>
                  <h4>Privacy First</h4>
                  <p>Complete anonymity and confidentiality in all interactions</p>
                </div>
                <div className="reason-card">
                  <span className="reason-icon">🎯</span>
                  <h4>Institution-Focused</h4>
                  <p>Designed for educational institutions with admin insights</p>
                </div>
                <div className="reason-card">
                  <span className="reason-icon">🤖</span>
                  <h4>AI-Powered</h4>
                  <p>Advanced AI technology combined with human empathy</p>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        {/* Blog Section */}
        <section id="blog" className="blog-section">
          <div className="blog-container">
            <div className="section-header">
              <h2>Mental Health Insights</h2>
              <p>Latest articles, tips, and research on student mental wellness</p>
            </div>
            
            <div className="blog-grid">
              <article className="blog-card featured">
                <div className="blog-image">
                  <div className="blog-category">Featured</div>
                  <span className="blog-icon">🧠</span>
                </div>
                <div className="blog-content">
                  <h3>Understanding Academic Stress: A Guide for Students</h3>
                  <p>Learn effective strategies to manage academic pressure, recognize stress symptoms, and build resilience during your educational journey.</p>
                  <div className="blog-meta">
                    <span className="blog-date">📅 Sep 15, 2025</span>
                    <span className="blog-read-time">⏱️ 5 min read</span>
                  </div>
                  <button className="read-more-btn">Read More</button>
                </div>
              </article>

              <article className="blog-card">
                <div className="blog-image">
                  <span className="blog-icon">🤝</span>
                </div>
                <div className="blog-content">
                  <h3>Building Support Networks in College</h3>
                  <p>Discover how to create meaningful connections and find your community in higher education.</p>
                  <div className="blog-meta">
                    <span className="blog-date">📅 Sep 12, 2025</span>
                    <span className="blog-read-time">⏱️ 4 min read</span>
                  </div>
                  <button className="read-more-btn">Read More</button>
                </div>
              </article>

              <article className="blog-card">
                <div className="blog-image">
                  <span className="blog-icon">😌</span>
                </div>
                <div className="blog-content">
                  <h3>Mindfulness Techniques for Students</h3>
                  <p>Simple meditation and mindfulness practices you can incorporate into your daily routine.</p>
                  <div className="blog-meta">
                    <span className="blog-date">📅 Sep 10, 2025</span>
                    <span className="blog-read-time">⏱️ 3 min read</span>
                  </div>
                  <button className="read-more-btn">Read More</button>
                </div>
              </article>

              <article className="blog-card">
                <div className="blog-image">
                  <span className="blog-icon">💪</span>
                </div>
                <div className="blog-content">
                  <h3>Overcoming Imposter Syndrome</h3>
                  <p>Practical steps to build confidence and recognize your achievements in academic settings.</p>
                  <div className="blog-meta">
                    <span className="blog-date">📅 Sep 8, 2025</span>
                    <span className="blog-read-time">⏱️ 6 min read</span>
                  </div>
                  <button className="read-more-btn">Read More</button>
                </div>
              </article>

              <article className="blog-card">
                <div className="blog-image">
                  <span className="blog-icon">🏥</span>
                </div>
                <div className="blog-content">
                  <h3>When to Seek Professional Help</h3>
                  <p>Understanding the signs that indicate it's time to reach out to mental health professionals.</p>
                  <div className="blog-meta">
                    <span className="blog-date">📅 Sep 5, 2025</span>
                    <span className="blog-read-time">⏱️ 4 min read</span>
                  </div>
                  <button className="read-more-btn">Read More</button>
                </div>
              </article>

              <article className="blog-card">
                <div className="blog-image">
                  <span className="blog-icon">🎯</span>
                </div>
                <div className="blog-content">
                  <h3>Setting Healthy Academic Goals</h3>
                  <p>Learn how to set realistic expectations and maintain work-life balance during studies.</p>
                  <div className="blog-meta">
                    <span className="blog-date">📅 Sep 3, 2025</span>
                    <span className="blog-read-time">⏱️ 5 min read</span>
                  </div>
                  <button className="read-more-btn">Read More</button>
                </div>
              </article>
            </div>

            <div className="blog-categories">
              <h3>Explore Topics</h3>
              <div className="categories-grid">
                <div className="category-tag">
                  <span className="category-icon">😰</span>
                  <span>Anxiety Management</span>
                </div>
                <div className="category-tag">
                  <span className="category-icon">📚</span>
                  <span>Study Tips</span>
                </div>
                <div className="category-tag">
                  <span className="category-icon">💤</span>
                  <span>Sleep Health</span>
                </div>
                <div className="category-tag">
                  <span className="category-icon">🏃‍♂️</span>
                  <span>Physical Wellness</span>
                </div>
                <div className="category-tag">
                  <span className="category-icon">🎭</span>
                  <span>Emotional Regulation</span>
                </div>
                <div className="category-tag">
                  <span className="category-icon">🌱</span>
                  <span>Personal Growth</span>
                </div>
              </div>
            </div>

            <div className="blog-cta">
              <h3>Stay Updated</h3>
              <p>Get the latest mental health tips and resources delivered to your inbox</p>
              <div className="newsletter-form">
                <input type="email" placeholder="Enter your email address" className="newsletter-input" />
                <button className="newsletter-btn">Subscribe</button>
              </div>
            </div>
          </div>
        </section>
        
        {/* Treatment & Intervention Section */}
        <section id="treatment" className="treatment-section">
          <div className="treatment-container">
            <div className="section-header">
              <h2>Comprehensive Treatment Framework</h2>
              <p>Evidence-based, culturally sensitive mental health interventions designed for Indian students</p>
            </div>

            {/* Treatment Overview */}
            <div className="treatment-overview">
              <div className="overview-card localized">
                <div className="overview-icon">🌏</div>
                <h3>Localized & Contextualized</h3>
                <p>Uses regional languages and cultural sensitivity tailored to Indian educational contexts</p>
              </div>
              <div className="overview-card customizable">
                <div className="overview-icon">🏛️</div>
                <h3>Institution-Customizable</h3>
                <p>Directly integrates with your college's own counselling cell and existing support systems</p>
              </div>
            </div>

            {/* Treatment Process Flow */}
            <div className="treatment-process">
              <h3>5-Stage Treatment Process</h3>
              
              {/* Stage 1: Early Screening */}
              <div className="process-stage">
                <div className="stage-number">1</div>
                <div className="stage-content">
                  <h4>Early Screening & Assessment</h4>
                  <div className="stage-details">
                    <div className="tools-used">
                      <h5>Standardized Validated Tools:</h5>
                      <div className="tool-tags">
                        <span className="tool-tag">PHQ-9 (Depression)</span>
                        <span className="tool-tag">GAD-7 (Anxiety)</span>
                        <span className="tool-tag">GHQ (General Health)</span>
                      </div>
                    </div>
                    <div className="risk-classification">
                      <h5>Risk Level Classification:</h5>
                      <div className="risk-levels">
                        <div className="risk-level low">
                          <span className="risk-indicator"></span>
                          <span>Low Risk</span>
                        </div>
                        <div className="risk-level moderate">
                          <span className="risk-indicator"></span>
                          <span>Moderate Risk</span>
                        </div>
                        <div className="risk-level high">
                          <span className="risk-indicator"></span>
                          <span>High Risk</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Stage 2: AI-Guided Interventions */}
              <div className="process-stage">
                <div className="stage-number">2</div>
                <div className="stage-content">
                  <h4>AI-Guided First-Line Interventions</h4>
                  <div className="stage-details">
                    <div className="intervention-grid">
                      <div className="intervention-card">
                        <div className="intervention-icon">🤖</div>
                        <h5>Interactive Chatbot</h5>
                        <ul>
                          <li>Evidence-based coping strategies</li>
                          <li>Breathing exercises & grounding techniques</li>
                          <li>Journaling prompts & mood tracking</li>
                        </ul>
                      </div>
                      <div className="intervention-card">
                        <div className="intervention-icon">📚</div>
                        <h5>Psychoeducation</h5>
                        <ul>
                          <li>Simple language explanations</li>
                          <li>Regional language translations</li>
                          <li>Cultural context integration</li>
                        </ul>
                      </div>
                      <div className="intervention-card">
                        <div className="intervention-icon">🔔</div>
                        <h5>Smart Reminders</h5>
                        <ul>
                          <li>Sleep hygiene notifications</li>
                          <li>Stress management tips</li>
                          <li>Study-life balance guidance</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Stage 3: Professional Escalation */}
              <div className="process-stage">
                <div className="stage-number">3</div>
                <div className="stage-content">
                  <h4>Escalation to Professional Help</h4>
                  <div className="stage-details">
                    <div className="escalation-info">
                      <div className="alert-system">
                        <div className="alert-icon">🚨</div>
                        <div className="alert-content">
                          <h5>Immediate Intervention Triggers</h5>
                          <p>High-risk cases including self-harm indicators are automatically flagged for immediate professional intervention</p>
                        </div>
                      </div>
                      <div className="professional-network">
                        <h5>Professional Network Integration:</h5>
                        <div className="network-tags">
                          <span className="network-tag">College Counselors</span>
                          <span className="network-tag">Licensed Therapists</span>
                          <span className="network-tag">Psychiatrists</span>
                          <span className="network-tag">Crisis Helplines</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Stage 4: Follow-up & Monitoring */}
              <div className="process-stage">
                <div className="stage-number">4</div>
                <div className="stage-content">
                  <h4>Follow-Up & Continuous Monitoring</h4>
                  <div className="stage-details">
                    <div className="monitoring-grid">
                      <div className="monitoring-card">
                        <div className="monitoring-icon">📊</div>
                        <h5>Periodic Re-Assessment</h5>
                        <p>Regular mental health score tracking using validated tools</p>
                      </div>
                      <div className="monitoring-card">
                        <div className="monitoring-icon">📈</div>
                        <h5>Progress Tracking</h5>
                        <p>Nudges to track improvement and celebrate milestones</p>
                      </div>
                      <div className="monitoring-card">
                        <div className="monitoring-icon">🎯</div>
                        <h5>Resource Recommendations</h5>
                        <p>Digital resources and scheduled check-ins based on progress</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Stage 5: Analytics */}
              <div className="process-stage">
                <div className="stage-number">5</div>
                <div className="stage-content">
                  <h4>Analytics for Administrators</h4>
                  <div className="stage-details">
                    <div className="analytics-dashboard">
                      <div className="analytics-feature">
                        <div className="analytics-icon">📊</div>
                        <div className="analytics-info">
                          <h5>Aggregated Insights</h5>
                          <p>Anonymous trend analysis across student populations</p>
                        </div>
                      </div>
                      <div className="analytics-feature">
                        <div className="analytics-icon">🔒</div>
                        <div className="analytics-info">
                          <h5>Privacy-Protected</h5>
                          <p>All data anonymized and GDPR compliant</p>
                        </div>
                      </div>
                      <div className="analytics-feature">
                        <div className="analytics-icon">📈</div>
                        <div className="analytics-info">
                          <h5>Institutional Metrics</h5>
                          <p>Success rates, engagement levels, and outcome tracking</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Treatment CTA */}
            <div className="treatment-cta">
              <h3>Experience Evidence-Based Care</h3>
              <p>Join thousands of students who have found support through our comprehensive treatment framework</p>
              <div className="cta-buttons">
                <button className="start-assessment-btn">Start Assessment</button>
                <button className="learn-more-btn">Learn More</button>
              </div>
            </div>
          </div>
        </section>
        
        {/* Contact Us Section */}
        <section id="contact" className="contact-section">
          <div className="contact-container">
            <div className="section-header">
              <h2>Get in Touch</h2>
              <p>Have questions about MEGHNA? We're here to help you on your mental wellness journey</p>
            </div>

            <div className="contact-content">
              <div className="contact-info">
                <div className="contact-card">
                  <div className="contact-icon">📧</div>
                  <h3>Email Us</h3>
                  <p>support@meghna.edu.in</p>
                  <p>info@meghna.edu.in</p>
                </div>

                <div className="contact-card">
                  <div className="contact-icon">📞</div>
                  <h3>Call Us</h3>
                  <p>+91 98765 43210</p>
                  <p>Available 24/7 for crisis support</p>
                </div>

                <div className="contact-card">
                  <div className="contact-icon">🏢</div>
                  <h3>Visit Us</h3>
                  <p>WellNest Headquarters</p>
                  <p>Innovation Hub</p>
                  <p>Ghaziabad</p>
                </div>

                <div className="contact-card">
                  <div className="contact-icon">🚨</div>
                  <h3>Crisis Helpline</h3>
                  <p>1800-XXX-HELP</p>
                  <p>Immediate support available</p>
                </div>
              </div>

              <div className="contact-form-section">
                <div className="contact-form">
                  <h3>Send us a Message</h3>
                  <form className="message-form">
                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="firstName">First Name</label>
                        <input type="text" id="firstName" name="firstName" placeholder="Enter your first name" />
                      </div>
                      <div className="form-group">
                        <label htmlFor="lastName">Last Name</label>
                        <input type="text" id="lastName" name="lastName" placeholder="Enter your last name" />
                      </div>
                    </div>

                    <div className="form-group">
                      <label htmlFor="email">Email Address</label>
                      <input type="email" id="email" name="email" placeholder="Enter your email" />
                    </div>

                    <div className="form-group">
                      <label htmlFor="institution">Institution</label>
                      <input type="text" id="institution" name="institution" placeholder="Your college/university" />
                    </div>

                    <div className="form-group">
                      <label htmlFor="subject">Subject</label>
                      <select id="subject" name="subject">
                        <option value="">Select a topic</option>
                        <option value="general">General Inquiry</option>
                        <option value="partnership">Institution Partnership</option>
                        <option value="technical">Technical Support</option>
                        <option value="feedback">Feedback</option>
                        <option value="crisis">Crisis Support</option>
                      </select>
                    </div>

                    <div className="form-group">
                      <label htmlFor="message">Message</label>
                      <textarea 
                        id="message" 
                        name="message" 
                        rows="5" 
                        placeholder="Tell us how we can help you..."
                      ></textarea>
                    </div>

                    <div className="form-group checkbox-group">
                      <label className="checkbox-label">
                        <input type="checkbox" id="privacy" name="privacy" />
                        <span className="checkmark"></span>
                        I agree to the <a href="#privacy">Privacy Policy</a> and <a href="#terms">Terms of Service</a>
                      </label>
                    </div>

                    <button type="submit" className="submit-btn">Send Message</button>
                  </form>
                </div>
              </div>
            </div>

            <div className="quick-links">
              <h3>Quick Links</h3>
              <div className="links-grid">
                <a href="#faq" className="quick-link">
                  <span className="link-icon">❓</span>
                  <span>FAQ</span>
                </a>
                <a href="#privacy" className="quick-link">
                  <span className="link-icon">🔒</span>
                  <span>Privacy Policy</span>
                </a>
                <a href="#terms" className="quick-link">
                  <span className="link-icon">📋</span>
                  <span>Terms of Service</span>
                </a>
                <a href="#careers" className="quick-link">
                  <span className="link-icon">💼</span>
                  <span>Careers</span>
                </a>
                <a href="#press" className="quick-link">
                  <span className="link-icon">📰</span>
                  <span>Press Kit</span>
                </a>
                <a href="#resources" className="quick-link">
                  <span className="link-icon">📚</span>
                  <span>Resources</span>
                </a>
              </div>
            </div>
          </div>
        </section>
        
        <div className="decorative-elements">
          <div className="flower flower-1"></div>
          <div className="flower flower-2"></div>
          <div className="flower flower-3"></div>
          <div className="flower flower-4"></div>
          
          <div className="decorative-ovals">
            <div className="oval oval-1"></div>
            <div className="oval oval-2"></div>
            <div className="oval oval-3"></div>
          </div>
        </div>
      </main>
    </>
  );
}

export default HomePage;