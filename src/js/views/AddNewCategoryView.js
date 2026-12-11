export class AddNewCategoryView {

    render(onNewCategoryName) {
        const form = this.createForm()

        this.addCategoryNameinputToForm(form) 
        this.addSubmitButtonToForm(form)
        this.handleSubmit(form, onNewCategoryName)

        return form
    }

    createForm() {
        const form = document.createElement('form')
        const label = document.createElement('label')
        label.textContent = 'Add new category:'
        form.appendChild(label)

        return form
    }

    addCategoryNameinputToForm(form) {
        const input = document.createElement('input')
        input.type = 'text'
        input.name = 'category'
        form.appendChild(input)
    }

    addSubmitButtonToForm(form) {
        const button = document.createElement('button')
        button.type = 'submit'
        button.textContent = 'Add'
        form.appendChild(button)
    }

    handleSubmit(form, onNewCategoryName) {
        form.addEventListener('submit', async (event) => {
            event.preventDefault()

            const input = form.querySelector('input[name="category"]')
            await onNewCategoryName(input.value.trim())
        })
    }
}
