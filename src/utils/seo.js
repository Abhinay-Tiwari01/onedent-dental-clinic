export const updatePageSEO = ({ title, description }) => {
  document.title = title ? `${title} | OneDent Dental Clinic` : 'OneDent Dental Clinic | Mira Road East';
  
  const metaDescription = document.querySelector('meta[name="description"]');
  if (metaDescription) {
    metaDescription.setAttribute('content', description || 'OneDent Dental Clinic - Dr. Siddhi Nandgaonkar Patekar. Quality dental care in Mira Road East.');
  }
};
