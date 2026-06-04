import '@testing-library/jest-dom'
import { vi } from 'vitest'
import React from 'react'

// Mock Next.js client navigation and Link in tests
vi.mock('next/navigation', () => {
	return {
		useRouter() {
			return {
				push: vi.fn(),
			}
		},
		usePathname() {
			return '/'
		},
		useSearchParams() {
			return {
				get: () => null,
			}
		}
	}
})

vi.mock('next/link', () => ({
	default: ({ children }: { children: React.ReactNode }) => children,
}))

// Mock next/image to render a simple img element
vi.mock('next/image', () => ({
	__esModule: true,
	default: (props: React.ImgHTMLAttributes<HTMLImageElement>) => {
		return React.createElement('img', props)
	}
}))

// Provide matchMedia for components that depend on it
Object.defineProperty(window, 'matchMedia', {
	writable: true,
	value: (query: string) => ({
		matches: false,
		media: query,
		onchange: null,
		addListener: vi.fn(),
		removeListener: vi.fn(),
		addEventListener: vi.fn(),
		removeEventListener: vi.fn(),
		dispatchEvent: vi.fn(),
	}),
})

// Mock localStorage
const storage: Record<string, string> = {}
Object.defineProperty(window, 'localStorage', {
	value: {
		getItem: (k: string) => storage[k] ?? null,
		setItem: (k: string, v: string) => (storage[k] = String(v)),
		removeItem: (k: string) => delete storage[k],
		clear: () => Object.keys(storage).forEach(k => delete storage[k]),
	},
})
