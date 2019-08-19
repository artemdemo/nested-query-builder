import React from 'react';

class QueryItem extends React.PureComponent {
    render() {
        return (
            <div className='query-item'>
                {this.props.children}
            </div>
        );
    }
}

export default QueryItem;
