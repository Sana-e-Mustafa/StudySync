// All colours and fonts live here, so one change updates every screen.
export const colors = {
  background: '#F3F6FF',
  card: '#FFFFFF',
  text: '#17224D',
  muted: '#5B668F',
  primary: '#2459E0',
  primaryLight: '#4C7DF5',
  track: '#DFE6FA',
  goal: '#FFB51F',
  overdue: '#C62828',
};

export const fonts = {
  regular: 'Poppins_400Regular',
  semiBold: 'Poppins_600SemiBold',
  bold: 'Poppins_700Bold',
};

// Icon and colours for each task type.
export const taskTypes = {
  assignment: { icon: 'document-text', back: '#D6E2FF', front: '#1D48B8' },
  quiz: { icon: 'pencil', back: '#FFD9CC', front: '#8A3012' },
  exam: { icon: 'school', back: '#FFE7A6', front: '#6B4A00' },
  project: { icon: 'laptop', back: '#C5F0DF', front: '#0B5A41' },
};

export const priorityColors = { high: '#E5484D', medium: '#F59E0B', low: '#22A06B' };
