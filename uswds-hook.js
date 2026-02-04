'use strict'

window.addEventListener('DOMContentLoaded', function () {
	// Uswds attaches events in DOMContentLoaded. Do the same to keep in sync
	var banner = parent.document.querySelectorAll('iframe.uswds-banner'),
		expander = document.querySelector('button')

	expander.addEventListener('click', function () {
		banner.classList.toggle('expanded')
	})

	window.addEventListener('blur', function () {
		if (banner.matches('.expanded'))
			expander.click()
	})

	window.addEventListener('keyup', function (keyup) {
		var esc = keyup.keyCode == 0x1B /* deprecated, but still most compatible */
		if (banner.matches('.expanded') && esc)
			expander.click()
	})
})
