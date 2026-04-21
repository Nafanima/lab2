import Api from '@/api/index';

class CandyTypes extends Api {
    candyTypes = (isFiltered) => {
        const url = isFiltered ? '/candyTypes/list-filtered.json' : '/candyTypes/list.json';
        return this.rest(url);
    };

    remove = ( id ) => this.rest('/candyTypes/delete-item', {
        method: 'POST', body: JSON.stringify({ id }),
    }).then(() => id)

    add = ( candy ) => this.rest('/candyTypes/add-item', {
        method: 'POST', body: JSON.stringify(candy),
    }).then(() => ({...candy, id: new Date().getTime()}))

    update = ( candy ) => this.rest('/candyTypes/update-item', {
        method: 'POST', body: JSON.stringify(candy),
    }).then(() => candy)
}
export default new CandyTypes();