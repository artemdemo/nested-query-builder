import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
import _get from 'lodash/get';
import Loading from '../Loading/Loading';
import Select from '../../Select/Select';
import Input from '../../Input/Input';
import NQAtom from '../NQAtom';

import './Atom.less';

/**
 * Object wrapper for Operator
 */
class Operator {
    static fromObject(data) {
        return new Operator(data.name, data.value);
    }

    constructor(name, value) {
        this.name = name;
        this.value = value;
    }
}

/**
 * Atom component
 */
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
        const { data } = this.props;

        if (!data.operator) {
            // If `data.operator` is undefined, then it means that Atom was just added.
            // In this case operators should be requested in order not to stop user interraction.
            this.requestOperators();
        } else {
            this.setState({
                operator: new Operator(data.operator, data.operator),
            });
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

    requestOperators() {
        const { onRequestOperators, data } = this.props;
        const result = onRequestOperators(data);
        if (result instanceof Promise) {
            this.setState({ loading: true });
            result
                .then((dataList) => {
                    const operators = dataList.map(data => Operator.fromObject(data));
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

    updateParent = () => {
        const { onChange, data } = this.props;
        onChange(data, {
            value: this.state.value,
            operator: this.state.operator,
        });
    };

    renderSelect() {
        if (this.state.operators.length === 0) {
            return (
                <button
                    onClick={() => {
                        this.requestOperators();
                    }}
                    className='mr-1 predicate-atom-operator-placeholder form-control'
                >
                    {_get(this.state, 'operator.name', '')}
                </button>
            );
        }
        const disabled = this.state.loading || this.state.loadingError;
        return (
            <Select
                className='mr-1'
                list={this.state.operators}
                value={this.state.operator}
                onChange={this.onChangeOperator}
                disabled={disabled}
            />
        );
    }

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
                    {this.renderSelect()}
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
