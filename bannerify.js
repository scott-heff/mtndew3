(function () {
	function onImagesLoaded(container, event) {
		var preloads = [];
		preloads.push.apply(preloads, container.getElementsByTagName("img"));
		preloads.push.apply(preloads, container.getElementsByTagName("lottie-player"));
		preloads.push.apply(preloads, container.getElementsByTagName("video"));
		var loaded = preloads.length;
		for (var i = 0; i < preloads.length; i++) {
			var tag = preloads[i].tagName.toLowerCase();
			if(tag === "lottie-player") {
				preloads[i].addEventListener("ready", function() {
					loaded--;
					if (loaded == 0) {
						event();
					}
				});
			} else if(tag === "video") {
				preloads[i].addEventListener('loadeddata', function() {
					loaded--;
					if (loaded == 0) {
						event();
					}
				}, false);
			} else if(tag === "img") {
				if (preloads[i].complete) {
					loaded--;
				}
				else {
					preloads[i].addEventListener("load", function() {
						loaded--;
						if (loaded == 0) {
							event();
						}
					});
				}
				if (loaded == 0) {
					event();
				}
			}
		}
	}
	
	onImagesLoaded(document.getElementById("b_17681194"), function() {
		var elements = document.getElementById("b_17681194").getElementsByClassName('js-bnfy');
		for (var i=0; i < elements.length; i++) {
			elements[i].style.display = 'block';
		}
		
		var playCount = 0;
		var lastPlay = true;
		function handleExits() {var el_img_17681194 = document.getElementById("img_17681194");
			var el_img_18311142 = document.getElementById("img_18311142");
			var el_img_18451084 = document.getElementById("img_18451084");
			var el_img_17811104 = document.getElementById("img_17811104");
			var el_img_18601281 = document.getElementById("img_18601281");
			
			el_img_18601281.className = "bnfy-enter";
			setTimeout(function() {
				el_img_18601281.className = "bnfy-exit";
			}, 3800);
			var el_img_18601282 = document.getElementById("img_18601282");
			
			el_img_18601282.className = "bnfy-enter";
			setTimeout(function() {
				el_img_18601282.className = "bnfy-exit";
			}, 6000);
			var el_img_18601283 = document.getElementById("img_18601283");
			
			el_img_18601283.className = "bnfy-enter";
			setTimeout(function() {
				el_img_18601283.className = "bnfy-exit";
			}, 8200);
			var el_img_18601284 = document.getElementById("img_18601284");
			
			el_img_18601284.className = "bnfy-enter";
			setTimeout(function() {
				el_img_18601284.className = "bnfy-exit";
			}, 10400);
			var el_img_17811083 = document.getElementById("img_17811083");
			var el_img_18601286 = document.getElementById("img_18601286");
			
			el_img_18601286.className = "bnfy-enter";
			setTimeout(function() {
				el_img_18601286.className = "bnfy-exit";
			}, 12600);
			var el_img_18601287 = document.getElementById("img_18601287");
			
			el_img_18601287.className = "bnfy-enter";
			setTimeout(function() {
				el_img_18601287.className = "bnfy-exit";
			}, 14800);
			var el_img_18601288 = document.getElementById("img_18601288");
			
			el_img_18601288.className = "bnfy-enter";
			setTimeout(function() {
				el_img_18601288.className = "bnfy-exit";
			}, 17000);
			var el_img_18601289 = document.getElementById("img_18601289");
			var el_img_17681208 = document.getElementById("img_17681208");
		}
		
		handleExits();
	});})();