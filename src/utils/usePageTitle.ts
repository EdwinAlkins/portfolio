import { useEffect } from 'react';
import site from '../site.json';

// Sets the browser tab title. Pass undefined while the title is not known yet
// (e.g. a project still loading): the current title is then left untouched.
// scripts/prerender.mjs writes the same titles into the static pages.
export const usePageTitle = (title: string | undefined): void => {
    useEffect(() => {
        if (!title) return;
        document.title = title === site.pages.home.title ? title : `${title} - ${site.owner}`;
    }, [title]);
};
