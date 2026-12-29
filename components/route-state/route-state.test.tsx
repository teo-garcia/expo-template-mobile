import Feather from '@expo/vector-icons/Feather'

import { fireEvent, render, screen } from '~/lib/test/render'

import {
  RouteLoadingState,
  RouteNotFoundState,
  RouteStateButton,
} from './route-state'

beforeAll(() => Feather.loadFont())

describe('RouteState', () => {
  it('names the retry button without the decorative icon', () => {
    const retry = jest.fn()
    render(<RouteStateButton onPress={retry}>Try again</RouteStateButton>)
    const button = screen.getByRole('button', { name: 'Try again' })
    expect(button).toHaveProp('accessibilityLabel', 'Try again')
    fireEvent.press(button)
    expect(retry).toHaveBeenCalledTimes(1)
  })

  it('renders loading state copy', () => {
    render(<RouteLoadingState />)

    expect(screen.getByText('Loading')).toBeTruthy()
    expect(screen.getByLabelText('Loading')).toBeTruthy()
  })

  it('renders not found state copy', () => {
    render(<RouteNotFoundState />)

    expect(screen.getByText('Screen not found')).toBeTruthy()
    expect(screen.getByText('Return home')).toBeTruthy()
  })
})
