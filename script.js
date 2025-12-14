//your JS code here. If required.
const bands = [
  'Anywhere But Here',
	
  'The Bled',
	
   'Counterparts',
	
   'The Devil Wears Prada',
	
  'The Midway State',
	
  'Norma Jean',
	
   'Oh, Sleeper',
	
  'An Old Dog',
	
  'Pierce the Veil',
	
	'The Plot in You',
	
	'Say Anything',
 
];

function stripArticle(name) {
  return name.replace(/^(a |an |the )/i, '').trim();
}

const sortedBands = bands.sort((a, b) =>
  stripArticle(a).localeCompare(stripArticle(b))
);

const ul = document.getElementById('band');

sortedBands.forEach(band => {
  const li = document.createElement('li');
  li.textContent = band;
  ul.appendChild(li);
});
