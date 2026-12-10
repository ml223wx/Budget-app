export class AddNewSubcategoryView {
    render(onSubmit) {
        const form = document.createElement('form')

        // const select = document.createElement('select')
        // categories.forEach(category => {
        //     const option = document.createElement('option')
        //     option.value = category.name
        //     option.textContent = category.name
        //     select.appendChild(option)
        // })

        const input = document.createElement('input')
        input.type = 'text'
        input.placeholder = 'New subcategory'

        const button = document.createElement('button')
        button.type = 'submit'
        button.textContent = 'Add subcategory'

        // form.append(select, input, button)
        
        form.append(input, button)

        // form.addEventListener('submit', async (event) => {
        //     event.preventDefault()
        //     await onSubmit(select.value, input.value.trim())
        // })

        form.addEventListener('submit', async (event) => {
            event.preventDefault()
            console.log('submit clicked')
            await onSubmit(input.value.trim())
        })

        return form
    }
}