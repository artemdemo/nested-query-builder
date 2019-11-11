import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
import Loading from '../../Loading/Loading';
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
                .then((operators) => {
                    const operator = operators.find(item => item.value === data.operator);
                    this.setState({
                        operators,
                        operator: operator || operators[0],
                        loading: false,
                    });
                })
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
        const disabled = this.state.loading || this.state.loadingError;
        return (
            <div
                className={classnames({
                    'predicate-atom': true,
                    'border border-danger rounded-lg': this.state.loadingError,
                })}
            >
                <Loading
                    className='predicate-atom'
                    isLoading={this.state.loading}
                >
                    <Select
                        className='mr-1'
                        list={this.state.operators}
                        value={this.state.operator}
                        onChange={this.onChangeOperator}
                        disabled={disabled}
                    />
                </Loading>
                <Input
                    value={data.value || ''}
                    onChange={this.onChangeValue}
                    disabled={disabled}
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
