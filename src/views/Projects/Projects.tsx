import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { gray1, blue1 } from '../../contantes/color';
import ProjectCard from './CardProject';
import { getProjects } from '../../utils/dbUtils';
import { Project as ProjectType } from '../../type';
import { usePostHog } from '@posthog/react';
import { usePageTitle } from '../../utils/usePageTitle';
import site from '../../site.json';

const ProjectContainer = styled.div`
  padding: 2rem;
  color: ${gray1};
`;

const ProjectGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(350px, 100%), 1fr));
  gap: 2rem;
  max-width: 1400px;
  margin: 0 auto;
`;

const PageHeader = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  margin-bottom: 2rem;
`;

const HeaderContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
`;

const PageTitle = styled.h1`
  font-size: 2rem;
  margin: 0;
  font-weight: 700;
`;

const PageSubtitle = styled.p`
  margin: 0;
  opacity: 0.7;
  font-size: 0.9rem;
`;

const FilterContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
`;

const FilterButton = styled.button<{ $active: boolean }>`
  background: ${({ $active }) => ($active ? 'rgba(144, 205, 244, 0.15)' : 'transparent')};
  color: ${({ $active }) => ($active ? blue1 : gray1)};
  border: 1px solid ${({ $active }) => ($active ? blue1 : 'rgba(255, 255, 255, 0.1)')};
  border-radius: 4px;
  padding: 0.4rem 0.85rem;
  font-size: 0.85rem;
  cursor: pointer;
  transition: all 0.2s ease;
  opacity: ${({ $active }) => ($active ? 1 : 0.7)};

  &:hover {
    opacity: 1;
    background: ${({ $active }) => ($active ? 'rgba(144, 205, 244, 0.2)' : 'rgba(255, 255, 255, 0.05)')};
  }
`;

type FilterType = 'all' | 'personal' | 'professional';

const Projects: React.FC = () => {
    const posthog = usePostHog();
    usePageTitle(site.pages.projects.title);
    const [projects, setProjects] = useState<ProjectType[]>([])
    const [filter, setFilter] = useState<FilterType>('all')

    useEffect(() => {
        const loadContent = async () => {
            const projects = await getProjects()
            setProjects(projects)
        }
        loadContent()
    }, [])

    const filteredProjects = projects
        .filter(project => {
            if (filter === 'all') return true;
            const isProfessional = project.experienceId !== -1;
            if (filter === 'professional') return isProfessional;
            if (filter === 'personal') return !isProfessional;
            return true;
        })
        .sort((a, b) => (a.order !== b.order ? a.order - b.order : a.id - b.id));

    return (
        <ProjectContainer>
            <PageHeader>
                <HeaderContent>
                    <PageTitle>Projects</PageTitle>
                    <PageSubtitle>Browse my portfolio projects</PageSubtitle>
                </HeaderContent>
                <FilterContainer>
                    <FilterButton
                        $active={filter === 'all'}
                        aria-pressed={filter === 'all'}
                        onClick={() => { setFilter('all'); posthog?.capture('projects_filter_changed', { filter: 'all' }); }}
                    >
                        Tous
                    </FilterButton>
                    <FilterButton
                        $active={filter === 'professional'}
                        aria-pressed={filter === 'professional'}
                        onClick={() => { setFilter('professional'); posthog?.capture('projects_filter_changed', { filter: 'professional' }); }}
                    >
                        Professionnels
                    </FilterButton>
                    <FilterButton
                        $active={filter === 'personal'}
                        aria-pressed={filter === 'personal'}
                        onClick={() => { setFilter('personal'); posthog?.capture('projects_filter_changed', { filter: 'personal' }); }}
                    >
                        Personnels
                    </FilterButton>
                </FilterContainer>
            </PageHeader>
            <ProjectGrid>
                {filteredProjects.map((project, index) => (
                    <ProjectCard key={project.id} project={project} eager={index < 3} />
                ))}
            </ProjectGrid>
        </ProjectContainer>
    );
};

export default Projects; 