import { AddNewCategoryModel } from '../models/AddNewCategoryModel.js'
import { AddNewCategoryView } from '../views/AddNewCategoryView.js'
import { AddNewSubcategoryController } from './AddNewSubcategoryController.js'

export class AddNewCategoryController {
    constructor(root, categoryManager, databaseHandler) {
        this.root = root
        this.databaseHandler = databaseHandler
        this.categoryManager = categoryManager
        this.model = new AddNewCategoryModel(categoryManager, databaseHandler)
        this.view = new AddNewCategoryView()
    }

    render() {
        const form = this.view.render(
            async (categoryNameInputFromView) => this.handleCategoryName(categoryNameInputFromView)
        )
        this.root.replaceChildren(form)
    }

    async handleCategoryName(categoryNameInputFromView) {
        this.pendingNewCategory = this.model.createCategory(categoryNameInputFromView)

            const addNewSubcategoryController = new AddNewSubcategoryController(this.root, this.categoryManager, this.databaseHandler)

            addNewSubcategoryController.render((subcategoryNameInput) => {
                this.categoryManager.addCategory(this.pendingNewCategory)
                this.categoryManager.addSubCategory(this.pendingNewCategory.name, subcategoryNameInput)
                this.model.saveCategory(this.pendingNewCategory) 
            })
    }

    // addEventListeners(form) {
    //         form.addEventListener('submit', (event) => {
    //             event.preventDefault()
    //             console.log('Form submitted - this.model.saveCategory()')
    //             this.model.saveCategory(this.newCategory)
    //         })
    // }
}
