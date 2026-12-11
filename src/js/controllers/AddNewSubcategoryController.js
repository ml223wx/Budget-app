import { AddNewSubcategoryModel } from '../models/AddNewSubcategoryModel.js'
import { AddNewSubcategoryView } from '../views/AddNewSubcategoryView.js'

export class AddNewSubcategoryController {
    constructor(root, categoryManager, databaseHandler) {
        this.root = root
        this.categoryManager = categoryManager
        this.model = new AddNewSubcategoryModel(categoryManager, databaseHandler)
        this.view = new AddNewSubcategoryView()
    }

    render(onAdd) {
        console.log('add new sub category render()')
        const form = this.view.render(
            // this.categoryManager.categories,
            // (categoryName, subCategoryName) => this.model.saveSubCategory(categoryName, subCategoryName)
            (subCategoryName) => {
            // console.log('callback här:'),
            // console.log(subCategoryName)
            onAdd(subCategoryName)
            }
        )
        this.root.replaceChildren(form)
    }

    consolFunction(){
        console.log('consolFunction called')
    }

    renderForCategory(categoryName, onSaved) {
        const form = this.view.render(async (subcategoryName) => {
            try {
                await this.model.saveSubCategory(categoryName, subcategoryName)
                onSaved()
            } catch (error) {
                console.error('Could not save subcategory:', error)
                alert(error.message)
            }
        })

        this.root.replaceChildren(form)
    }

}
