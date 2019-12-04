import React from 'react';

class NestedQuery extends React.PureComponent {
    render() {
        return (
            <div data-mock='NestedQuery'>
                {JSON.stringify(this.props, null, 2)}
            </div>
        );
    }
}

export default NestedQuery;
