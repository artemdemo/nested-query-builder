import React from 'react';
import PropTypes from 'prop-types';
import Select from '../../Select/Select';
import Input from '../../Input/Input';
import NQAtom from '../NQAtom';

import './Atom.less';

const operators = [
    {name: 'Equal', value: 'eq'},
    {name: 'Not Equal', value: 'neq'},
];

class Atom extends React.PureComponent {
    constructor(props) {
        super(props);

        this.state = {
            operator: operators[0],
            value: '',
        };
    }

    onChangeOperator = (operator) => {
        this.setState({
            operator,
        }, this.updateParent);
    };

    onChangeValue = (e) => {
        this.setState({
            value: e.target.value,
        }, this.updateParent);
    };

    updateParent = () => {
        const { onChange, data } = this.props;
        onChange(data, {
            value: this.state.value,
            operator: this.state.operator,
        });
    };

    render() {
        const { data } = this.props;
        return (
            <div className='predicate-atom'>
                <Select
                    list={operators}
                    value={this.state.operator}
                    onChange={this.onChangeOperator}
                />
                <Input
                    value={data.value || ''}
                    onChange={this.onChangeValue}
                />
            </div>
        );
    }
}

Atom.propTypes = {
    data: PropTypes.instanceOf(NQAtom).isRequired,
    onChange: PropTypes.func.isRequired,
};

export default Atom;
