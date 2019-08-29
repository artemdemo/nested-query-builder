import React from 'react';
import PropTypes from 'prop-types';
import Select from '../../Select/Select';
import Input from '../../Input/Input';
import NQAtom from '../NQAtom';

import './Atom.less';

class Atom extends React.PureComponent {
    constructor(props) {
        super(props);

        this.state = {
            operator: null,
            operators: [],
            value: '',
            loading: false,
            loadingError: false,
        };
    }

    componentDidMount() {
        const { onRequestOperators, data } = this.props;
        const result = onRequestOperators(data);
        if (result instanceof Promise) {
            this.setState({ loading: true });
            result
                .then(operators => this.setState({
                    operators,
                    operator: operators[0],
                    loading: false,
                }))
                .catch((err) => {
                    this.setState({
                        loading: false,
                        loadingError: true,
                    });
                    console.error(err);
                });
        } else {
            this.setState({ operators: result });
        }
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
                    list={this.state.operators}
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
    onRequestOperators: PropTypes.func.isRequired,
};

export default Atom;
