import Api from '@/api/index';

class Stores extends Api {
    stores = () => this.rest('/stores/list.json');

    remove = ( id ) => this.rest('/stores/delete-item', {
        method: 'POST', body: JSON.stringify({ id }),
    }).then(() => id)

    add = ( store ) => this.rest('/stores/add-item', {
        method: 'POST', body: JSON.stringify(store),
    }).then(() => ({...store, id: new Date().getTime()}))

    update = ( store ) => this.rest('/stores/update-item', {
        method: 'POST', body: JSON.stringify(store),
    }).then(() => store)
}
export default new Stores();