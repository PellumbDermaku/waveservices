export const company = {
  name: 'Wave Services GmbH',
  legalForm: 'Gesellschaft mit beschränkter Haftung',
  street: 'Rütihofstrasse 19',
  zipCity: '8049 Zürich',
  country: 'Schweiz',
  uid: 'CHE-217.479.942',
  chId: 'CH-020-4094448-9',
  registerOffice: 'Handelsregisteramt des Kantons Zürich',
  manager: 'Agron Ismajli',
  email: 'info.a.waveservices@gmail.com',
  phoneDisplay: '+41 79 594 79 79',
  phoneE164: '41795947979',
} as const

export const companyAddress = `${company.street}, ${company.zipCity}, ${company.country}`
