import {SplitWrapper} from'../SplitWrapper.js'
import {SplitModel} from '../models/SplitModel.js'
import {SplitView} from '../views/SplitView.js'

export class SplitController {
    constructor (root, databaseHandler) {
        this.root = root,
        this.databaseHandler = databaseHandler
        this.model = new SplitModel(databaseHandler)
        this.view = new SplitView()
    }

    render() {
        const form = this.view.render()

        form.addEventListener('submit', async (event) => {
            event.preventDefault()

            const data = new FormData(form)

            try {
                const savedSplit = await this.model.saveSplit({
                    name: data.get('name'),
                    person: data.get('person'),
                    amount: data.get('amount')
                })

                console.log('Sparad split:', savedSplit)
                form.reset()
            } catch (error) {
                console.error('Kunde inte spara split:', error)
                alert(error.message)
            }
        })

        this.root.replaceChildren(form)
    }
}