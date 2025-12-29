<template>
	<header class="site-header">
        <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.0.2/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-EVSTQN3/azprG1Anm3QDgpJLIm9Nao0Yz1ztcQTwFspd3yD65VohhpuuCOmLASjC" crossorigin="anonymous">
		<div class="top-line" />
		<nav class="navbar">
			<div class="brand">
				<img :src="logo" alt="Sevee logo" class="logo" />
			</div>
			<ul class="nav-items">
				<li class="nav-item">
					<router-link to="/" :class="{ active: isActiveExact('/') }">Inicio</router-link>
				</li>
				<li class="nav-item has-dropdown" :class="{ open: isActivePrefix('/votantes-nacionales') }">
					<router-link to="/votantes-nacionales" :class="{ active: isActivePrefix('/votantes-nacionales') }">Votantes Nacionales</router-link>
					<ul class="dropdown">
						<li class="dropdown-item"><router-link to="/votantes-nacionales/1992">Votantes Nacionales 1992</router-link></li>
						<li class="dropdown-item"><router-link to="/votantes-nacionales/1996">Votantes Nacionales 1996</router-link></li>
						<li class="dropdown-item"><router-link to="/votantes-nacionales/1998">Votantes Nacionales 1998</router-link></li>
						<li class="dropdown-item"><router-link to="/votantes-nacionales/2009">Votantes Nacionales 2009</router-link></li>
						<li class="dropdown-item"><router-link to="/votantes-nacionales/2013">Votantes Nacionales 2013</router-link></li>
						<li class="dropdown-item"><router-link to="/votantes-nacionales/2017">Votantes Nacionales 2017</router-link></li>
						<li class="dropdown-item"><router-link to="/votantes-nacionales/2021">Votantes Nacionales 2021</router-link></li>
						<li class="dropdown-item"><router-link to="/votantes-nacionales/2023">Votantes Nacionales 2023</router-link></li>
					</ul>
				</li>
				<li class="nav-item has-dropdown" :class="{ open: isActivePrefix('/votantes-extranjeros') }">
					<router-link to="/votantes-extranjeros" :class="{ active: isActivePrefix('/votantes-extranjeros') }">Votantes Extranjeros</router-link>
					<ul class="dropdown">
						<li class="dropdown-item"><router-link to="/votantes-extranjeros/2009">Votantes Extranjero 2009</router-link></li>
						<li class="dropdown-item"><router-link to="/votantes-extranjeros/2013">Votantes Extranjero 2013</router-link></li>
						<li class="dropdown-item"><router-link to="/votantes-extranjeros/2017">Votantes Extranjero 2017</router-link></li>
						<li class="dropdown-item"><router-link to="/votantes-extranjeros/2021">Votantes Extranjero 2021</router-link></li>
						<li class="dropdown-item"><router-link to="/votantes-extranjeros/2023">Votantes Extranjero 2023</router-link></li>
						<li class="dropdown-item"><router-link to="/votantes-extranjeros/2025">Votantes Extranjero 2025</router-link></li>
					</ul>
				</li>
				<li class="nav-item">
					<router-link to="/about">Acerca De</router-link>
				</li>
			</ul>
		</nav>
		<div class="bottom-line" />
	</header>
</template>

<script>
export default {
	name: 'NavBar',
	data() {
		return {
			logo: require('../assets/Sevee_NavBar.svg')
		}
	},
	methods: {
		isActivePrefix(prefix) {
			return this.$route.path.startsWith(prefix)
		},
		isActiveExact(path) {
			return this.$route.path === path
		}
	}
}
</script>

<style scoped>
.site-header {
	width: 100%;
}
.top-line {
	height: 2px;
	background: #222;
}
.bottom-line {
	height: 2px;
	background: #cfcfcf;
}
.navbar {
	display: flex;
	align-items: center;
	justify-content: flex-start;
	padding: 14px 32px;
}
.brand {
	position: static;
	margin-right: auto;
}
.logo {
	height: 36px;
	width: auto;
}
.nav-items {
	list-style: none;
	display: flex;
	gap: 42px;
	margin: 0;
	padding: 0;
	margin-left: auto;
}
.nav-item a {
	text-decoration: none;
	color: #1f5fb0; /* default link blue */
	font-weight: 600;
}
.nav-item a.active,
.nav-item a.router-link-active,
.dropdown-item a.router-link-active {
	color: #f5a623; /* active orange */
}
.nav-item a:hover,
.dropdown-item a:hover {
	color: #f5a623;
}

.has-dropdown.open > a {
	color: #f5a623;
}

/* Dropdown */
.has-dropdown {
	position: relative;
}
.dropdown {
	position: absolute;
	top: 32px;
	left: -12px;
	display: none;
	flex-direction: column;
	background: #fff;
	box-shadow: 0 6px 20px rgba(0,0,0,0.15);
	border: 1px solid #e7e7e7;
	padding: 8px 0;
	width: 260px;
	z-index: 1000;
}
.dropdown-item {
	list-style: none;
}
.dropdown-item a {
	display: block;
	padding: 12px 16px;
	color: #1f5fb0;
}
.dropdown-item a:hover {
	background: #f5f8ff;
}
.has-dropdown:hover .dropdown {
	display: flex;
}

/* make sure brand and items align nicely on small widths */
@media (max-width: 640px) {
	.navbar {
		justify-content: space-between;
	}
	.nav-items {
		gap: 14px;
	}
	.brand {
		position: static;
	}
	.dropdown {
		left: 0;
	}
}
</style>
