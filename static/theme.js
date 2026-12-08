let theme;
try {
	theme = localStorage.getItem('theme');
} catch {
	theme = 'dark';
}
if (theme !== 'light' && theme !== 'dark') {
	theme = 'dark';
}
document.documentElement.dataset.theme = theme;
