const ADD_NEW_SUBCATEGORY = '__add_new_subcategory__'

export class AddExpenseView { 

    constructor(categories) {
        this.categories = categories
    }
    
    render(onCategorySelected, onCreateNewCategory, onCreateNewSubcategory) {
        this.onCategorySelected = onCategorySelected
        this.onCreateNewCategory = onCreateNewCategory
        this.onCreateNewSubcategory = onCreateNewSubcategory
        const form = this.createForm()

        return form
    }

    createForm() {
        const form = document.createElement('form')
        const subcategorySelect = document.createElement('select')
        subcategorySelect.name = 'subcategory'
        subcategorySelect.disabled = true

        this.addEventListenerToSubcategorySelect(subcategorySelect)

        this.addElementsToForm(form, subcategorySelect)
        return form
    }

    addEventListenerToSubcategorySelect(subcategorySelect) {
        subcategorySelect.addEventListener('change', () => {
            if (subcategorySelect.value === ADD_NEW_SUBCATEGORY) {
                subcategorySelect.value = ''
                this.onCreateNewSubcategory()
            }
        })
    }

    addElementsToForm(form, subcategorySelect) {
        this.addInputAmountEditorToForm(form)
        this.addDatePickerToForm(form)
        this.addCommentEditorToForm(form)
        this.createCategoryButtonsAndAddToForm(this.categories, form, subcategorySelect)
        this.createNewCategoryButtonAndAddToForm(form)
        this.addSubcategoryPickerToForm(subcategorySelect, form)

        form.appendChild(subcategorySelect)

        this.addSaveExpenseButton(form)
        // this.addNewSubcategoryInputFieldToForm(form)

        return form
    }

    addInputAmountEditorToForm (form) {
        const inputAmount = document.createElement('input')
        inputAmount.type = 'number'
        inputAmount.placeholder = 0
        inputAmount.name = 'expense'
        form.appendChild(inputAmount)
    }

    addDatePickerToForm(form){
        const inputDate = document.createElement('input')
        inputDate.type = 'date'
        inputDate.name = 'date'
        form.appendChild(inputDate)
    }

    addCommentEditorToForm(form){
        const inputComment = document.createElement('input')
        inputComment.type = 'text'
        inputComment.placeholder = 'Add a comment'
        inputComment.name = 'comment'
        form.appendChild(inputComment)
    }

    createCategoryButtonsAndAddToForm(categories, form, subcategorySelect) {
        categories.forEach(category => {
            const button = document.createElement('button')
            button.type = 'button'
            button.name = 'category-button'
            button.textContent = category.name
            // When this button is clicked, the selected category object will be passed to the callback function.
            console.log('category')
            console.log(category)
            button.addEventListener('click', () => {
                this.onCategorySelected(category)
                this.showSubcategories(category, subcategorySelect)
                // const newSubcategoryInput = form.querySelector('input[name="new-subcategory"]')
                // newSubcategoryInput.disabled = false
            })
            form.appendChild(button)
        })
    }

    createNewCategoryButtonAndAddToForm(form) {
        const button = document.createElement('button')
        button.type = 'button'
        button.name = 'new-category-button'
        button.textContent = '... Add new category'
        button.addEventListener('click', () => this.onCreateNewCategory('Test new category'))
        form.appendChild(button)
    }

    addSubcategoryPickerToForm(subcategorySelect, form){
        const placeholder = document.createElement('option')
        placeholder.value = ''
        placeholder.textContent = 'Choose subcategory'
        subcategorySelect.appendChild(placeholder)
    }

    showSubcategories(category, subcategorySelect) {
        subcategorySelect.disabled = false
        subcategorySelect.replaceChildren()
        for (const subcategory of category.subCategories) {
            console.log('subcategory')
            console.log(subcategory)
            const option = document.createElement('option')
            option.value = subcategory
            option.textContent = subcategory
            subcategorySelect.appendChild(option)
        }
        const addOption = document.createElement('option')
        addOption.value = ADD_NEW_SUBCATEGORY
        addOption.textContent = 'Add new subcategory'
        subcategorySelect.appendChild(addOption)
    }

    addSaveExpenseButton (form) {
        const submitButton = document.createElement('button')
        submitButton.type = 'submit'
        submitButton.textContent = 'Save Expense'
        form.appendChild(submitButton)
    }

    // addNewSubcategoryInputFieldToForm(form) {
    //     const inputSubcategory = document.createElement('input')
    //     inputSubcategory.type = 'text'
    //     inputSubcategory.placeholder = 'Add a new subcategory'
    //     inputSubcategory.name = 'new-subcategory'
    //     inputSubcategory.disabled = true
    //     form.appendChild(inputSubcategory)

    // }
 }