// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces

declare global {
	/** The commit the app was built from; see `vite.config.ts`. */
	const __COMMIT__: string;

	namespace App {
		// interface Locals {}
		// interface Error {}
		// interface PageData {}
		// interface PageState {}
	}
}

export {};
