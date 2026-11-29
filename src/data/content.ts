// Home page content per language. English comes from site.ts; Indonesian text
// from site-id.ts is laid over the same structure, so galleries, tags and links
// stay defined once.
import type { Lang } from '../i18n/ui';
import { homePath } from '../i18n/ui';
import * as en from './site';
import * as idText from './site-id';

function localizeProjects(): en.Project[] {
  return en.projects.map((p) => {
    const t = idText.projectTextId[p.title];
    if (!t) throw new Error(`Missing Indonesian text for project "${p.title}"`);
    const { subprojects: subText, ...rest } = t;
    if ((p.subprojects?.length ?? 0) !== (subText?.length ?? 0)) {
      throw new Error(`Indonesian subprojects of "${p.title}" do not match the English ones`);
    }
    return {
      ...p,
      ...rest,
      subprojects: p.subprojects?.map((sp, i) => ({ ...sp, ...subText![i] })),
    };
  });
}

export function getContent(lang: Lang) {
  if (lang === 'en') {
    return {
      site: en.site,
      nav: en.nav,
      hero: en.hero,
      about: en.about,
      expertise: en.expertise,
      stats: en.stats,
      experience: en.experience,
      projects: en.projects,
      skills: en.skills,
      skillChips: en.skillChips,
      languages: en.languages,
      education: en.education,
      certifications: en.certifications,
      beyond: en.beyond,
    };
  }
  return {
    site: { ...en.site, ...idText.siteId },
    nav: en.nav.map((item) => ({
      // '/#about' becomes '/id/#about'; other pages (dashboard) stay English.
      href: item.href.replace(/^\/(?=#|$)/, homePath.id),
      label: idText.navLabelsId[item.label] ?? item.label,
    })),
    hero: idText.heroId,
    about: idText.aboutId,
    expertise: idText.expertiseId,
    stats: idText.statsId,
    experience: idText.experienceId,
    projects: localizeProjects(),
    skills: en.skills,
    skillChips: idText.skillChipsId,
    languages: idText.languagesId,
    education: idText.educationId,
    certifications: idText.certificationsId,
    beyond: idText.beyondId,
  };
}
