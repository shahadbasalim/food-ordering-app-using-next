'use client'
import { store } from '@/core/redux/store'
import { Provider } from 'react-redux'

interface ReduxProvidersProps {
    children: React.ReactNode
}

export default function ReduxProviders({ children }: ReduxProvidersProps) {
    return <Provider store={store}>{children}</Provider>
}