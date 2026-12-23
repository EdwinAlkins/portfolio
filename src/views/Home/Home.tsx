import React from 'react';
import styled from 'styled-components';
import { blue1, gray1, gray2 } from '../../contantes/color';
import { Link } from 'react-router';
import { usePostHog } from '@posthog/react';
import { usePageTitle } from '../../utils/usePageTitle';
import site from '../../site.json';

const HomeContainer = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: calc(100vh - 80px); // Adjust based on your header height
  text-align: center;
  padding: 0 2rem;
`;

const PrivacyLink = styled(Link)`
  position: absolute;
  bottom: 1rem;
  right: 1.25rem;
  color: ${gray2};
  font-size: 0.75rem;
  text-decoration: none;
  opacity: 0.6;
  transition: opacity 0.2s ease, color 0.2s ease;

  &:hover {
    opacity: 1;
    color: ${blue1};
  }
`;

const Title = styled.h1`
  font-size: 3rem;
  color: ${gray1};
  margin-bottom: 0.5rem;
`;

const Subtitle = styled.h2`
  font-size: 2rem;
  margin-bottom: 2rem;
  color: ${gray1}; 
  
  span {
    color: ${blue1};
  }
`;

const SocialLinks = styled.div`
  display: flex;
  gap: 2rem;
  margin-top: 2rem;
`;

const SocialLink = styled.a`
  color: ${gray1};
  font-size: 1.5rem;
  transition: color 0.2s ease;

  &:hover {
    color: ${blue1};
  }
`;

const LookAroundSection = styled.div`
  margin-top: 1rem;
  text-align: center;
`;

const LookAroundTitle = styled.h3`
  font-size: 1.2rem;
  color: ${gray1};
  margin-bottom: 1.5rem;
  letter-spacing: 2px;
`;

const ButtonGroup = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  justify-content: center;
`;

const NavButton = styled(Link)`
  padding: 0.5rem 1rem;
  border: 2px solid ${blue1};
  border-radius: 20px;
  color: ${gray1};
  text-decoration: none;
  font-size: 0.9rem;
  transition: all 0.2s ease;
  cursor: pointer;

  &:hover {
    background-color: ${blue1};
    color: white;
  }
`;

const Home: React.FC = () => {
    const posthog = usePostHog();
    usePageTitle(site.pages.home.title);

    const handleResumeClick = () => {
        // High-intent signal: a recruiter opening the CV.
        posthog?.capture('resume_opened', {
            source: 'home_page',
            file: 'cv-william-nauroy-v2.pdf',
        });
        // Flag the visitor so they can be filtered/cohorted in PostHog later
        // (only persists for visitors who consented to cookies).
        posthog?.setPersonProperties({
            has_viewed_resume: true,
            last_resume_view: new Date().toISOString(),
        });
    };

    return (
        <HomeContainer>
            <Title>Hi, I'm William Nauroy!</Title>
            <Subtitle>
                I'm a <span>Full Stack & DevOps Engineer</span>.
            </Subtitle>
            <LookAroundSection>
                <LookAroundTitle>Take a look around :</LookAroundTitle>
                <ButtonGroup>
                    <NavButton to="/portfolio/about" onClick={() => posthog?.capture('home_nav_button_clicked', { label: 'About', source: 'home' })}>
                        <i className="fas fa-user"></i> About
                    </NavButton>
                    <NavButton to="/portfolio/experience" onClick={() => posthog?.capture('home_nav_button_clicked', { label: 'Experience', source: 'home' })}>
                        <i className="fas fa-briefcase"></i> Exp
                    </NavButton>
                    <NavButton to="/portfolio/pdf/cv-william-nauroy-v2.pdf" target="_blank" rel="noopener noreferrer" onClick={handleResumeClick}>
                        <i className="far fa-file-alt"></i> CV
                    </NavButton>
                    <NavButton to="/portfolio/projects" onClick={() => posthog?.capture('home_nav_button_clicked', { label: 'Projects', source: 'home' })}>
                        <i className="fas fa-folder"></i> Projects
                    </NavButton>
                    <NavButton to="/portfolio/articles" onClick={() => posthog?.capture('home_nav_button_clicked', { label: 'Articles', source: 'home' })}>
                        <i className="fas fa-newspaper"></i> Articles
                    </NavButton>
                </ButtonGroup>
            </LookAroundSection>
            <SocialLinks>
                <SocialLink href="https://github.com/EdwinAlkins" target="_blank" rel="noopener noreferrer" onClick={() => posthog?.capture('home_social_link_clicked', { platform: 'github' })}>
                    <i className="fab fa-github"></i>
                </SocialLink>
                <SocialLink href="https://www.linkedin.com/in/william-nauroy" target="_blank" rel="noopener noreferrer" onClick={() => posthog?.capture('home_social_link_clicked', { platform: 'linkedin' })}>
                    <i className="fab fa-linkedin"></i>
                </SocialLink>
                <SocialLink href="/portfolio/pdf/cv-william-nauroy-v2.pdf" target="_blank" rel="noopener noreferrer" onClick={handleResumeClick}>
                    <i className="far fa-file-alt"></i>
                </SocialLink>
                <SocialLink href="https://dev.to/edwinalkins" target="_blank" rel="noopener noreferrer" onClick={() => posthog?.capture('home_social_link_clicked', { platform: 'devto' })}>
                    <i className="fab fa-dev"></i>
                </SocialLink>
            </SocialLinks>
            <PrivacyLink to="/portfolio/privacy" onClick={() => posthog?.capture('privacy_link_clicked', { source: 'home' })}>Privacy Policy</PrivacyLink>
        </HomeContainer>
    );
};

export default Home; 