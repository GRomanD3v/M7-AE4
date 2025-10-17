import { mount} from '@vue/test-utils'
import MyHeader from '@/components/MyHeader.vue'

describe('MyHeader', () => {
    it('renderizar correctamente el título recibido por props', () => {
        // se crea una variable emboltorio que monta el componente
        const wrapper = mount(MyHeader, {
            props: {
                title: 'Hola Mundo',
                color: 'Yellow'
            }
        })
        // se verifica que el texto del componente contenga 'Hola Mundo' o el que escribamos
        // expect(wrapper.text()).toContain('Hola Mundo')
        expect(wrapper.get('h1').text()).toBe('Hola Mundo')
    })
    it('aplicar el color de fondo recibido por props', () => {
        // se crea una variable emboltorio que monta el componente
        const wrapper = mount(MyHeader, {
            props: {
                title: 'Hola Mundo',
                color: 'Yellow'
            }
        })
        // se verifica que el color de fondo del componente sea 'Yellow' o el que escribamos
        expect(wrapper.get('header').attributes('style')).toBe('background-color: Yellow;')
    })
})


