import React from 'react';
import styled from 'styled-components';
import { gray1, blue1 } from '../../contantes/color';
import { usePageTitle } from '../../utils/usePageTitle';
import site from '../../site.json';

const AboutContainer = styled.div`
  padding: 2rem;
  color: ${gray1};
  margin-top: 5rem;

  @media (max-width: 768px) {
    padding: 1rem;
    margin-top: 0rem;
  }
`;

const Title = styled.h1`
  font-size: 3rem;
  color: ${blue1};
  margin-bottom: 1rem;
  text-align: center;

  @media (max-width: 768px) {
    font-size: 2rem;
  }
`;


const Presentation = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: 2rem;

  @media (max-width: 768px) {
    flex-direction: column-reverse;
    gap: 1rem;
  }
`;

const TextColumn = styled.div`
  display: flex;
  flex-direction: column;
  max-width: 30%;

  @media (max-width: 768px) {
    max-width: 100%;
    text-align: center;
  }
`;

const Description = styled.p`
  font-size: 1.5rem;
  margin-bottom: 2rem;
  color: ${gray1};
  span {
    color: ${blue1};
  }

  @media (max-width: 768px) {
    font-size: 1.2rem;
  }
`;

const Image = styled.img`
  width: 300px;
  height: 300px;
  border-radius: 5%;
  margin-top: 2rem;

  @media (max-width: 768px) {
    width: 200px;
    height: 200px;
    margin-top: 1rem;
  }
`;

const CompanyLink = styled.a`
  color: ${blue1};
  text-decoration: none;
  text-decoration: underline;
  &:hover {
    text-decoration: underline;
  }
`;

const TechIcons = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 1rem;

  @media (max-width: 768px) {
    flex-wrap: wrap;
    justify-content: center;
  }
`;

const TechIcon = styled.a`
  color: ${gray1};
  font-size: 1.5rem;
  transition: color 0.2s ease;
  
  &:hover {
    color: ${blue1};
  }
`;

const About: React.FC = () => {
  usePageTitle(site.pages.about.title);
  const technologies = ["python", "docker", "aws", "react", "node", "git", "linux", "js", "java", "rust"]
  return (
    <AboutContainer>
      <Title>About Me</Title>
      <Presentation>
        <TextColumn>
          <Description>
            Hello, my name is <span>William</span> and I'm currently working at{' '}
            <CompanyLink href="https://www.lengow.com/" target="_blank" rel="noopener noreferrer">
              Lengow
            </CompanyLink>{' '}
            as a <span>Senior Software Engineer & Tech Lead</span>.
            <br />
            <br />
            I graduated from the{' '}
            <CompanyLink href="https://polytech.univ-nantes.fr/" target="_blank" rel="noopener noreferrer">
              Polytech Nantes
            </CompanyLink>{' '}
            in computer science. I'm a Full Stack & DevOps Engineer (frontend, backend, architecture and datascience).
          </Description>
          <TechIcons>
            {technologies.map((technology) => (
              <TechIcon key={technology} className={`fab fa-${technology}`}></TechIcon>
            ))}
          </TechIcons>
        </TextColumn>
        <Image src={"/portfolio/IMG_20240516_220132_026.jpg"} alt="William" />
      </Presentation>
    </AboutContainer>
  );
};

export default About; 