import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filterProjects,
  validateContactForm,
  formatWhatsAppUrl,
  getYearsOfStudy,
} from '@/lib/utils/portfolioLogic';
import { Project } from '@/lib/types/portfolio';

const mockProjects: Project[] = [
  {
    id: 'proj-1',
    category: 'operations',
    title: { id: 'Manajemen Data BPJS', en: 'BPJS Data Management' },
    subtitle: { id: 'Operasional', en: 'Operations' },
    organization: 'BPJS Ketenagakerjaan',
    period: '2025',
    image: '/test.jpg',
    summary: { id: 'Ringkasan', en: 'Summary' },
    impactMetrics: [{ label: { id: 'Metrik', en: 'Metric' }, value: '100%' }],
    responsibilities: { id: ['Tugas 1'], en: ['Task 1'] },
    tools: ['Excel', 'SMILE'],
    keyOutcome: { id: 'Hasil', en: 'Result' },
  },
  {
    id: 'proj-2',
    category: 'business_dev',
    title: { id: 'Bazaar Festival Gen Z', en: 'Gen Z Festival Bazaar' },
    subtitle: { id: 'Sponsor & Vendor', en: 'Sponsor & Vendor' },
    organization: 'Universitas Esa Unggul',
    period: '2024',
    image: '/test2.jpg',
    summary: { id: 'Ringkasan', en: 'Summary' },
    impactMetrics: [{ label: { id: 'Sponsor', en: 'Sponsor' }, value: '100%' }],
    responsibilities: { id: ['Tugas 2'], en: ['Task 2'] },
    tools: ['PowerPoint', 'Budgeting'],
    keyOutcome: { id: 'Hasil', en: 'Result' },
  },
];

test('filterProjects handles category filtering', () => {
  const all = filterProjects(mockProjects, 'all');
  assert.equal(all.length, 2);

  const ops = filterProjects(mockProjects, 'operations');
  assert.equal(ops.length, 1);
  assert.equal(ops[0].id, 'proj-1');

  const biz = filterProjects(mockProjects, 'business_dev');
  assert.equal(biz.length, 1);
  assert.equal(biz[0].id, 'proj-2');
});

test('filterProjects handles keyword search across titles and tools', () => {
  const queryExcel = filterProjects(mockProjects, 'all', 'excel');
  assert.equal(queryExcel.length, 1);
  assert.equal(queryExcel[0].id, 'proj-1');

  const queryBazaar = filterProjects(mockProjects, 'all', 'festival');
  assert.equal(queryBazaar.length, 1);
  assert.equal(queryBazaar[0].id, 'proj-2');
});

test('validateContactForm checks valid and invalid submissions', () => {
  const invalid = validateContactForm({
    name: 'A',
    email: 'not-an-email',
    subject: '',
    message: 'short',
  });
  assert.equal(invalid.isValid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.subject);
  assert.ok(invalid.errors.message);

  const valid = validateContactForm({
    name: 'Hiring Manager',
    email: 'recruiter@company.com',
    subject: 'Management Trainee Opportunity',
    message: 'We are very interested in scheduling an interview with Bimo Aryo Tedjo.',
  });
  assert.equal(valid.isValid, true);
  assert.equal(Object.keys(valid.errors).length, 0);
});

test('formatWhatsAppUrl properly sanitizes phone numbers and encodes message', () => {
  const url = formatWhatsAppUrl('+62 887-0961-6266', 'Halo Bimo, ingin diskusi!');
  assert.ok(url.startsWith('https://wa.me/6288709616266?text='));
  assert.ok(url.includes('Halo%20Bimo'));
});

test('getYearsOfStudy calculates duration accurately', () => {
  assert.equal(getYearsOfStudy(2022, 2026), 4);
});
