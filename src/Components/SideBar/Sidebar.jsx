import styles from './Sidebar.module.css';

function Icon({ children }) {
	return (
		<svg viewBox="0 0 24 24" aria-hidden="true">
			{children}
		</svg>
	);
}

function NavLink({ href, label, active = false, children }) {
	return (
		<a className={styles.navLink} href={href} aria-current={active ? 'page' : undefined}>
			<Icon>{children}</Icon>
			<span>{label}</span>
		</a>
	);
}

export default function Sidebar() {
	return (
		<aside className={styles.sideBar} aria-label="Main sidebar">
			<a className={styles.brand} href="index.html" aria-label="Daymark home">
				<span className={styles.brandMark} aria-hidden="true">
					<svg viewBox="0 0 24 24" fill="none">
						<path d="M5 5h5v5H5zM14 5h5v5h-5zM5 14h5v5H5z" />
						<path d="M14 14h5v5h-5z" />
					</svg>
				</span>
				<span className={styles.brandCopy}>
					<strong>Daymark</strong>
					<small>Make room for what matters</small>
				</span>
			</a>

			<nav className={styles.sidebarNav} aria-label="Workspace">
				<p className={styles.navHeading}>WORKSPACE</p>
				<NavLink href="index.html" label="Home" active>
					<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />
				</NavLink>
				<NavLink href="tasks.html" label="Tasks">
					<path d="m9 11 2 2 4-4M5 5h14v14H5zM8 3v4M16 3v4" />
				</NavLink>
				<NavLink href="calendar.html" label="Calendar">
					<rect x="3" y="5" width="18" height="16" rx="2" />
					<path d="M16 3v4M8 3v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01" />
				</NavLink>
				<NavLink href="focus.html" label="Focus">
					<circle cx="12" cy="12" r="9" />
					<circle cx="12" cy="12" r="5" />
					<path d="M12 10v4M10 12h4" />
				</NavLink>
			</nav>

			<nav className={`${styles.sidebarNav} ${styles.secondaryNav}`} aria-label="More">
				<p className={styles.navHeading}>MORE</p>
				<NavLink href="account.html" label="Account">
					<circle cx="12" cy="8" r="4" />
					<path d="M4 21a8 8 0 0 1 16 0" />
				</NavLink>
				<NavLink href="settings.html" label="Settings">
					<path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z" />
					<path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.7a8 8 0 0 1-1.4.8l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.4-.8l-1.7.7-1.4-2.4 1.4-1.1a7 7 0 0 1 0-1.7l-1.4-1.1 1.4-2.4 1.7.7a8 8 0 0 1 1.4-.8l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.4.8l1.7-.7 1.4 2.4-1.4 1.1a7 7 0 0 1 0 1.6Z" />
				</NavLink>
				<NavLink href="about.html" label="About">
					<circle cx="12" cy="12" r="9" />
					<path d="M12 11v5M12 8h.01" />
				</NavLink>
			</nav>

			<div className={styles.sidebarFooter}>
				<a className={styles.loginLink} href="Login.html">
					<Icon>
						<path d="M10 17l5-5-5-5M15 12H3M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6" />
					</Icon>
					<span>Log in</span>
					<span className={styles.loginArrow} aria-hidden="true">&#8599;</span>
				</a>
				<p className={styles.sidebarNote}>A little more intention, every day.</p>
			</div>
		</aside>
	);
}
