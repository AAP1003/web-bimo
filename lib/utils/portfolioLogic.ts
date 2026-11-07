import { Project, ProjectCategory } from '@/lib/types/portfolio';

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ValidationResult {
  isValid: boolean;
  errors: Partial<Record<keyof ContactFormData, string>>;
}

export function filterProjects(
  projects: Project[],
  category: ProjectCategory,
  searchQuery: string = ''
): Project[] {
  const query = searchQuery.trim().toLowerCase();

  return projects.filter((project) => {
    const matchesCategory = category === 'all' || project.category === category;
    if (!matchesCategory) return false;

    if (!query) return true;

    const inTitleId = project.title.id.toLowerCase().includes(query);
    const inTitleEn = project.title.en.toLowerCase().includes(query);
    const inOrg = project.organization.toLowerCase().includes(query);
    const inTools = project.tools.some((t) => t.toLowerCase().includes(query));

    return inTitleId || inTitleEn || inOrg || inTools;
  });
}

export function validateContactForm(data: ContactFormData): ValidationResult {
  const errors: Partial<Record<keyof ContactFormData, string>> = {};

  if (!data.name || data.name.trim().length < 2) {
    errors.name = 'Nama minimal 2 karakter / Name must be at least 2 characters';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!data.email || !emailRegex.test(data.email.trim())) {
    errors.email = 'Format email tidak valid / Invalid email format';
  }

  if (!data.subject || data.subject.trim().length < 3) {
    errors.subject = 'Subjek minimal 3 karakter / Subject must be at least 3 characters';
  }

  if (!data.message || data.message.trim().length < 10) {
    errors.message = 'Pesan minimal 10 karakter / Message must be at least 10 characters';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function formatWhatsAppUrl(phoneNumber: string, message: string): string {
  const cleanPhone = phoneNumber.replace(/[^0-9]/g, '');
  const encodedText = encodeURIComponent(message);
  return `https://wa.me/${cleanPhone}?text=${encodedText}`;
}

export function getYearsOfStudy(startYear: number, endYear: number): number {
  return Math.max(1, endYear - startYear);
}
