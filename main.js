(function() {
	function print(msg) {
		alert("[九大図書館用参照例生成ブックマークレット]\n\n" + msg);
	}
	if (!document.URL.startsWith("https://catalog.lib.kyushu-u.ac.jp")) {
		print("九州大学付属図書館Webページでのみ利用可能です。");
		return;
	}
	const title = document.querySelector(".book-title-trd").textContent;
	const responsibility = document.querySelector("td.RESPONSIBILITY").textContent;
	const publication = document.querySelector("td.PUBLICATION").textContent;
	const url = document.querySelector("input#page-url.page-url-input").value;
	print(`『${title}』, ${responsibility}, ${publication}, ${url}`);
})();
