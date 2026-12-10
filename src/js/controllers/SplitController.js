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


}